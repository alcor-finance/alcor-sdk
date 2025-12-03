import { ethers, BigNumber } from 'ethers';
import { YieldSDK } from '../src';
import {
  ANVIL_RPC,
  TAKER_PRIVATE_KEY,
  MARKET_MAKER_PRIVATE_KEY,
  CURRENCY,
  DECIMALS,
  setupTestAccounts,
  checkContractDeployments
} from './setup';

describe('Buy CALL Options Integration Tests', () => {
  let provider: ethers.providers.JsonRpcProvider;
  let takerWallet: ethers.Wallet;
  let marketMakerWallet: ethers.Wallet;
  let takerSDK: YieldSDK;
  let marketMakerSDK: YieldSDK;
  let sellOrderId: BigNumber;
  let optionId: BigNumber;

  beforeAll(async () => {
    console.log('🧪 Starting Buy CALL Options Tests on Anvil');
    console.log(`RPC: ${ANVIL_RPC}`);
    console.log(`Currency: ${CURRENCY}\n`);

    // Initialize provider
    provider = new ethers.providers.JsonRpcProvider(ANVIL_RPC);

    // Check connection
    const network = await provider.getNetwork();
    console.log(`✓ Connected to network: ${network.name} (chainId: ${network.chainId})`);

    // Initialize wallets
    takerWallet = new ethers.Wallet(TAKER_PRIVATE_KEY, provider);
    marketMakerWallet = new ethers.Wallet(MARKET_MAKER_PRIVATE_KEY, provider);

    console.log(`Taker address: ${takerWallet.address}`);
    console.log(`Market Maker address: ${marketMakerWallet.address}\n`);

    // Check contract deployments
    await checkContractDeployments(provider);

    // Setup test accounts
    const { takerWbtc, mmUsdc } = await setupTestAccounts(
      provider,
      takerWallet.address,
      marketMakerWallet.address
    );

    expect(takerWbtc.gt(0)).toBeTruthy();
    expect(mmUsdc.gt(0)).toBeTruthy();

    // Initialize SDKs
    takerSDK = new YieldSDK(provider, takerWallet);
    marketMakerSDK = new YieldSDK(provider, marketMakerWallet);

    console.log('✅ Setup complete!\n');
  });

  describe('CALL Option Creation (Lower Strike)', () => {
    it('should create a CALL option sell order with lower strike (10% below market)', async () => {
      const collateralAmount = ethers.utils.parseUnits('0.001', DECIMALS);
      const currentPrice = ethers.utils.parseUnits('95000', 8); // $95,000 for WBTC
      const strikePrice = currentPrice.mul(90).div(100); // 10% OTM (below market)
      const now = Math.floor(Date.now() / 1000);

      // Verify balance
      const balance = await takerSDK.checkCollateralRequirements(
        takerWallet.address,
        collateralAmount,
        CURRENCY
      );

      expect(balance.hasBalance).toBeTruthy();

      const sellOrderParams = {
        optionType: 'CALL' as const,
        currency: CURRENCY,
        strikes: [strikePrice],
        amount: collateralAmount,
        expiry: now + 7 * 24 * 60 * 60, // 7 days
        startPremium: ethers.utils.parseUnits('100', 6), // $100
        endPremium: ethers.utils.parseUnits('50', 6), // $50
        orderExpiry: now + 24 * 60 * 60 // 24 hours
      };

      console.log(`  Creating CALL order (lower strike) with params:`, {
        strike: ethers.utils.formatUnits(strikePrice, 8),
        amount: ethers.utils.formatUnits(collateralAmount, DECIMALS),
        percentageOTM: '10% below market',
        expiry: new Date(sellOrderParams.expiry * 1000).toISOString()
      });

      const createResult = await takerSDK.createSellOrder(sellOrderParams);
      const receipt = await createResult.tx.wait();
      sellOrderId = createResult.sellOrderId;

      expect(receipt.status).toBe(1);
      expect(sellOrderId.gt(0)).toBeTruthy();

      console.log(`✓ Created CALL sell order (lower strike): ${sellOrderId.toString()}`);
      console.log(`  Strike: $${ethers.utils.formatUnits(strikePrice, 8)}`);
      console.log(`  Amount: ${ethers.utils.formatUnits(collateralAmount, DECIMALS)} ${CURRENCY}`);
    });

    it('should retrieve CALL order details', async () => {
      const orderDetails = await takerSDK.getSellOrderDetails(sellOrderId, CURRENCY);

      expect(orderDetails.taker.toLowerCase()).toBe(takerWallet.address.toLowerCase());
      expect(orderDetails.status).toBe(0); // ACTIVE

      const currentPremium = await takerSDK.getCurrentPremium(sellOrderId, CURRENCY);
      console.log(`✓ CALL order (lower strike) ${sellOrderId.toString()} is ACTIVE`);
      console.log(`  Current Premium: $${ethers.utils.formatUnits(currentPremium, 6)}`);
    });

    it('should list active CALL orders', async () => {
      const { orders, total } = await marketMakerSDK.getActiveSellOrders(CURRENCY, 0, 10);

      expect(total.gt(0)).toBeTruthy();
      
      // Find our CALL order
      const ourOrder = orders.find(o => 
        o.taker.toLowerCase() === takerWallet.address.toLowerCase()
      );

      expect(ourOrder).toBeDefined();
      console.log(`✓ Found ${total.toString()} active sell orders including our CALL (lower strike)`);
    });
  });

  describe('CALL Option Purchase and Exercise', () => {
    it('should purchase the CALL option', async () => {
      // Get premium (SDK will handle USDC approval automatically)
      const premiumToPay = await marketMakerSDK.getCurrentPremium(sellOrderId, CURRENCY);
      console.log(`  Premium to pay: $${ethers.utils.formatUnits(premiumToPay, 6)}`);

      // Purchase order
      const purchaseResult = await marketMakerSDK.purchaseSellOrder(sellOrderId, CURRENCY);
      const receipt = await purchaseResult.tx.wait();
      optionId = purchaseResult.optionId;

      expect(receipt.status).toBe(1);
      expect(optionId.gt(0)).toBeTruthy();

      console.log(`✓ Purchased CALL option (lower strike)! Option ID: ${optionId.toString()}`);
    });

    it('should retrieve CALL option details', async () => {
      const optionDetails = await marketMakerSDK.getOptionDetails(optionId, CURRENCY);

      expect(optionDetails.marketMaker.toLowerCase()).toBe(marketMakerWallet.address.toLowerCase());
      expect(optionDetails.taker.toLowerCase()).toBe(takerWallet.address.toLowerCase());
      expect(optionDetails.premium.gt(0)).toBeTruthy();
      expect(optionDetails.exercised).toBe(false);

      console.log(`✓ CALL option (lower strike) ${optionId.toString()} details:`);
      console.log(`  Premium Paid: $${ethers.utils.formatUnits(optionDetails.premium, 6)}`);
      console.log(`  Strike: $${ethers.utils.formatUnits(optionDetails.params.strikes[0], 8)}`);
      console.log(`  Expiry: ${new Date(optionDetails.params.expiry * 1000).toLocaleString()}`);
    });

    it('should show market maker CALL position', async () => {
      const mmPosition = await marketMakerSDK.getMarketMakerOptions(marketMakerWallet.address, CURRENCY);

      expect(mmPosition.totalPremiumPaid.gt(0)).toBeTruthy();
      expect(mmPosition.activeOptionsCount.gt(0)).toBeTruthy();

      console.log(`✓ Market Maker CALL Position:`);
      console.log(`  Total Premium Paid: $${ethers.utils.formatUnits(mmPosition.totalPremiumPaid, 6)}`);
      console.log(`  Active Options: ${mmPosition.activeOptionsCount.toString()}`);
    });
  });

  describe('CALL Option Settlement', () => {
    it('should fail to settle unexpired CALL option', async () => {
      await expect(async () => {
        const settleResult = await marketMakerSDK.settleOption(optionId, CURRENCY);
        await settleResult.tx.wait();
      }).rejects.toThrow();

      console.log('✓ CALL option (lower strike) cannot be settled before expiry (expected)');
    });
  });
});
