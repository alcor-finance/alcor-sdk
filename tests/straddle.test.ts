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

describe('STRADDLE Options Integration Tests', () => {
  let provider: ethers.providers.JsonRpcProvider;
  let takerWallet: ethers.Wallet;
  let marketMakerWallet: ethers.Wallet;
  let takerSDK: YieldSDK;
  let marketMakerSDK: YieldSDK;
  let sellOrderId: BigNumber;
  let optionId: BigNumber;

  beforeAll(async () => {
    console.log('🧪 Starting STRADDLE Options Tests on Anvil');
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

  describe('STRADDLE Option Creation', () => {
    it('should create a STRADDLE option sell order (ATM)', async () => {
      const amount = ethers.utils.parseUnits('0.001', DECIMALS);
      const currentPrice = ethers.utils.parseUnits('95000', 8); // $95,000 for WBTC (8 decimals)
      const strikePrice = currentPrice; // ATM strike
      const now = Math.floor(Date.now() / 1000);

      // Verify balance (SDK will handle approval automatically)
      const balance = await takerSDK.checkCollateralRequirements(
        takerWallet.address,
        amount,
        CURRENCY
      );

      expect(balance.hasBalance).toBeTruthy();

      const sellOrderParams = {
        optionType: 'STRADDLE' as const,
        currency: CURRENCY,
        strikes: [strikePrice],
        amount: amount,
        expiry: now + 7 * 24 * 60 * 60, // 7 days
        startPremium: ethers.utils.parseUnits('200', 6), // $200 (higher for straddle)
        endPremium: ethers.utils.parseUnits('100', 6), // $100
        orderExpiry: now + 24 * 60 * 60 // 24 hours
      };

      console.log(`  Creating STRADDLE order with params:`, {
        strike: ethers.utils.formatUnits(strikePrice, 8),
        amount: ethers.utils.formatUnits(amount, DECIMALS),
        position: 'ATM',
        expiry: new Date(sellOrderParams.expiry * 1000).toISOString(),
        note: 'STRADDLE = CALL + PUT at same strike (optionTypeId=2 for WBTC)'
      });

      const createResult = await takerSDK.createSellOrder(sellOrderParams);
      const receipt = await createResult.tx.wait();
      sellOrderId = createResult.sellOrderId;

      expect(receipt.status).toBe(1);
      expect(sellOrderId.gt(0)).toBeTruthy();

      console.log(`✓ Created STRADDLE sell order: ${sellOrderId.toString()}`);
      console.log(`  Strike: $${ethers.utils.formatUnits(strikePrice, 8)} (ATM)`);
      console.log(`  Amount: ${ethers.utils.formatUnits(amount, DECIMALS)} ${CURRENCY}`);
      console.log(`  Type: CALL + PUT at same strike`);
    });

    it('should retrieve STRADDLE order details', async () => {
      const orderDetails = await takerSDK.getSellOrderDetails(sellOrderId, CURRENCY);

      expect(orderDetails.taker.toLowerCase()).toBe(takerWallet.address.toLowerCase());
      expect(orderDetails.status).toBe(0); // ACTIVE
      expect(BigNumber.from(orderDetails.params.optionTypeId).toNumber()).toBe(2); // STRADDLE type ID for WBTC

      const currentPremium = await takerSDK.getCurrentPremium(sellOrderId, CURRENCY);
      console.log(`✓ STRADDLE order ${sellOrderId.toString()} is ACTIVE`);
      console.log(`  Option Type ID: ${orderDetails.params.optionTypeId} (STRADDLE)`);
      console.log(`  Current Premium: $${ethers.utils.formatUnits(currentPremium, 6)}`);
    });

    it('should list active STRADDLE orders', async () => {
      const { orders, total } = await marketMakerSDK.getActiveSellOrders(CURRENCY, 0, 10);

      expect(total.gt(0)).toBeTruthy();
      
      // Find STRADDLE orders (optionTypeId 2 for WBTC STRADDLEs)
      const straddleOrders = orders.filter(o => BigNumber.from(o.params.optionTypeId).toNumber() === 2);

      expect(straddleOrders.length).toBeGreaterThan(0);
      console.log(`✓ Found ${straddleOrders.length} active STRADDLE orders out of ${total.toString()} total`);
    });
  });

  describe('STRADDLE Option Purchase and Exercise', () => {
    it('should purchase the STRADDLE option', async () => {
      // Get premium (SDK will handle USDC approval automatically)
      const premiumToPay = await marketMakerSDK.getCurrentPremium(sellOrderId, CURRENCY);
      console.log(`  Premium to pay: $${ethers.utils.formatUnits(premiumToPay, 6)}`);
      console.log(`  Note: Higher premium reflects both CALL and PUT exposure`);

      // Purchase order
      const purchaseResult = await marketMakerSDK.purchaseSellOrder(sellOrderId, CURRENCY);
      const receipt = await purchaseResult.tx.wait();
      optionId = purchaseResult.optionId;

      expect(receipt.status).toBe(1);
      expect(optionId.gt(0)).toBeTruthy();

      console.log(`✓ Purchased STRADDLE option! Option ID: ${optionId.toString()}`);
    });

    it('should retrieve STRADDLE option details', async () => {
      const optionDetails = await marketMakerSDK.getOptionDetails(optionId, CURRENCY);

      expect(optionDetails.marketMaker.toLowerCase()).toBe(marketMakerWallet.address.toLowerCase());
      expect(optionDetails.taker.toLowerCase()).toBe(takerWallet.address.toLowerCase());
      expect(optionDetails.premium.gt(0)).toBeTruthy();
      expect(optionDetails.exercised).toBe(false);

      console.log(`✓ STRADDLE option ${optionId.toString()} details:`);
      console.log(`  Premium Paid: $${ethers.utils.formatUnits(optionDetails.premium, 6)}`);
      console.log(`  Strike: $${ethers.utils.formatUnits(optionDetails.params.strikes[0], 8)}`);
      console.log(`  Expiry: ${new Date(optionDetails.params.expiry * 1000).toLocaleString()}`);
      console.log(`  Strategy: Profits from large price movements in either direction`);
    });

    it('should show market maker STRADDLE position', async () => {
      const mmPosition = await marketMakerSDK.getMarketMakerOptions(marketMakerWallet.address, CURRENCY);

      expect(mmPosition.totalPremiumPaid.gt(0)).toBeTruthy();
      expect(mmPosition.activeOptionsCount.gt(0)).toBeTruthy();

      // Find straddle options
      const straddleOptions = mmPosition.options.filter(o => o.params.optionTypeId === 2);

      console.log(`✓ Market Maker STRADDLE Position:`);
      console.log(`  Total Premium Paid: $${ethers.utils.formatUnits(mmPosition.totalPremiumPaid, 6)}`);
      console.log(`  Total Active Options: ${mmPosition.activeOptionsCount.toString()}`);
      console.log(`  STRADDLE Options: ${straddleOptions.length}`);
    });
  });

  describe('STRADDLE Option Settlement', () => {
    it('should fail to settle unexpired STRADDLE option', async () => {
      await expect(async () => {
        const settleResult = await marketMakerSDK.settleOption(optionId, CURRENCY);
        await settleResult.tx.wait();
      }).rejects.toThrow();

      console.log('✓ STRADDLE option cannot be settled before expiry (expected)');
    });

    it('should verify STRADDLE profitability zones', () => {
      // This is a conceptual test to document straddle behavior
      const strikePrice = 95000; // ATM strike
      const premiumPaid = 200; // Example premium
      
      const upperBreakeven = strikePrice + premiumPaid;
      const lowerBreakeven = strikePrice - premiumPaid;

      console.log('\n📊 STRADDLE Profitability Analysis:');
      console.log(`  Strike Price: $${strikePrice}`);
      console.log(`  Premium Paid: $${premiumPaid}`);
      console.log(`  Upper Breakeven: $${upperBreakeven} (price must go above)`);
      console.log(`  Lower Breakeven: $${lowerBreakeven} (price must go below)`);
      console.log(`  Max Loss: $${premiumPaid} (if price stays at strike)`);
      console.log(`  Max Profit: Unlimited (in either direction)`);
      console.log(`  Best for: High volatility expectations\n`);

      expect(upperBreakeven).toBeGreaterThan(strikePrice);
      expect(lowerBreakeven).toBeLessThan(strikePrice);
    });
  });
});
