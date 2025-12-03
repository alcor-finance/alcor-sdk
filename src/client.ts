import { BigNumber, Contract, providers, Signer, ContractTransaction, utils } from 'ethers';
import { CONTRACTS, ABIS } from './config';
import {
  CurrencyType,
  OptionType,
  OPTION_TYPE_IDS,
  CreateSellOrderOptions,
  SellOrderDetails,
  OptionDetails,
  TakerPosition,
  MarketMakerPosition,
  ActiveSellOrders,
  SettleResult
} from './types';

export class AlcorSDK {
  private provider: providers.Provider;
  private signer?: Signer;

  // Contract instances
  private wbtcUniversalContract: Contract;
  private wethUniversalContract: Contract;
  private wbtcTakerStorage: Contract;
  private wethTakerStorage: Contract;
  private wbtcToken: Contract;
  private wethToken: Contract;
  private usdcToken: Contract;

  constructor(provider: providers.Provider, signer?: Signer) {
    this.provider = provider;
    this.signer = signer;

    const signerOrProvider = signer || provider;

    // Initialize WBTC contracts
    this.wbtcUniversalContract = new Contract(
      CONTRACTS.WBTC.UniversalOptionContract,
      ABIS.UniversalOptionContract,
      signerOrProvider
    );
    this.wbtcTakerStorage = new Contract(
      CONTRACTS.WBTC.TakerStorage,
      ABIS.TakerStorage,
      provider
    );
    this.wbtcToken = new Contract(
      CONTRACTS.WBTC.token,
      ABIS.ERC20,
      signerOrProvider
    );

    // Initialize WETH contracts
    this.wethUniversalContract = new Contract(
      CONTRACTS.WETH.UniversalOptionContract,
      ABIS.UniversalOptionContract,
      signerOrProvider
    );
    this.wethTakerStorage = new Contract(
      CONTRACTS.WETH.TakerStorage,
      ABIS.TakerStorage,
      provider
    );
    this.wethToken = new Contract(
      CONTRACTS.WETH.token,
      ABIS.ERC20,
      signerOrProvider
    );

    // Initialize USDC
    this.usdcToken = new Contract(
      CONTRACTS.USDC,
      ABIS.ERC20,
      signerOrProvider
    );
  }

  // ===== HELPER METHODS =====

  private getUniversalContract(currency: CurrencyType): Contract {
    return currency === 'WBTC' ? this.wbtcUniversalContract : this.wethUniversalContract;
  }

  private getTakerStorage(currency: CurrencyType): Contract {
    return currency === 'WBTC' ? this.wbtcTakerStorage : this.wethTakerStorage;
  }

  private getToken(currency: CurrencyType): Contract {
    return currency === 'WBTC' ? this.wbtcToken : this.wethToken;
  }

  private getOptionTypeId(optionType: OptionType, currency: CurrencyType): number {
    return OPTION_TYPE_IDS[currency][optionType];
  }

  private requireSigner(): Signer {
    if (!this.signer) {
      throw new Error('Signer required for this operation');
    }
    return this.signer;
  }

  // ===== TAKER OPERATIONS =====

  /**
   * Create a new sell order
   */
  async createSellOrder(options: CreateSellOrderOptions): Promise<{
    tx: ContractTransaction;
    sellOrderId: BigNumber;
  }> {
    this.requireSigner();

    const {
      optionType,
      currency,
      strikes,
      amount,
      expiry,
      startPremium,
      endPremium,
      orderExpiry,
      collateralAmount,
      referrer
    } = options;

    const optionTypeId = this.getOptionTypeId(optionType, currency);
    const contract = this.getUniversalContract(currency);
    const takerAddress = await this.signer!.getAddress();
    const token = this.getToken(currency);

    // Calculate actual collateral needed
    const actualCollateral = collateralAmount || amount;

    // Check and approve collateral if needed
    const allowance = await token.allowance(takerAddress, contract.address);
    if (allowance.lt(actualCollateral)) {
      const approveTx = await token.approve(contract.address, actualCollateral);
      await approveTx.wait();
    }

    const orderParams = {
      optionTypeId,
      strikes,
      amount,
      expiry,
      startPremium,
      endPremium,
      orderExpiry
    };

    const result = await contract.createSellOrder(
      orderParams,
      takerAddress,
      referrer || '0x0000000000000000000000000000000000000000',
      actualCollateral,
      { gasLimit: 600000 } // Increased gas limit for complex options like straddles
    );

    const receipt = await result.wait();

    // Extract sell order ID from events
    const event = receipt.events?.find((e: any) => e.event === 'SellOrderCreated');
    const sellOrderId = event?.args?.sellOrderId;

    if (!sellOrderId) {
      throw new Error('Failed to extract sell order ID from transaction');
    }

    return { tx: result, sellOrderId };
  }

  /**
   * Create a straddle order (convenience method with proper formatting)
   */
  async createStraddleOrder(options: Omit<CreateSellOrderOptions, 'optionType'>): Promise<{
    tx: ContractTransaction;
    sellOrderId: BigNumber;
  }> {
    // Ensure strike prices are in 18 decimals (parseEther format)
    // The contract expects strikes in 18 decimals regardless of underlying asset decimals
    const formattedStrikes = options.strikes.map(strike => {
      // If strike value is small (appears to be in 8 or fewer decimals), convert to 18 decimals
      if (strike.lt(utils.parseUnits('1', 12))) {
        // Strike appears to be a price value in 8 decimals - convert to 18 decimals
        return utils.parseEther(utils.formatUnits(strike, 8));
      }
      return strike;
    });

    return this.createSellOrder({
      ...options,
      optionType: 'STRADDLE',
      strikes: formattedStrikes
    });
  }

  /**
   * Create a STRADDLE option sell order (matches frontend interface)
   */
  async createStraddleOption(
    strike: BigNumber,
    amount: BigNumber,
    expiry: number,
    startPremium: BigNumber,
    endPremium: BigNumber,
    orderExpiry: number,
    collateralAmount?: BigNumber,
    referrer?: string,
    currency: CurrencyType = 'WBTC'
  ): Promise<{ tx: ContractTransaction; sellOrderId: BigNumber }> {
    this.requireSigner();

    const optionTypeId = this.getOptionTypeId('STRADDLE', currency);
    const contract = this.getUniversalContract(currency);
    const takerAddress = await this.signer!.getAddress();
    const token = this.getToken(currency);

    // Calculate actual collateral needed
    const actualCollateral = collateralAmount || amount;

    // Check and approve collateral if needed
    const allowance = await token.allowance(takerAddress, contract.address);
    if (allowance.lt(actualCollateral)) {
      const approveTx = await token.approve(contract.address, actualCollateral);
      await approveTx.wait();
    }

    const orderParams = {
      optionTypeId,
      strikes: [strike], // Straddle uses single strike (ATM)
      amount,
      expiry,
      startPremium,
      endPremium,
      orderExpiry
    };

    const result = await contract.createSellOrder(
      orderParams,
      takerAddress,
      referrer || '0x0000000000000000000000000000000000000000',
      actualCollateral,
      { gasLimit: 600000 }
    );

    const receipt = await result.wait();

    // Extract sell order ID from events
    const event = receipt.events?.find((e: any) => e.event === 'SellOrderCreated');
    const sellOrderId = event?.args?.sellOrderId;

    if (!sellOrderId) {
      throw new Error('Failed to extract sell order ID from transaction');
    }

    return { tx: result, sellOrderId };
  }

  /**
   * Cancel an active sell order
   */
  async cancelSellOrder(sellOrderId: BigNumber, currency: CurrencyType): Promise<ContractTransaction> {
    this.requireSigner();
    const contract = this.getUniversalContract(currency);
    return await contract.cancelOrder(sellOrderId);
  }

  /**
   * Adjust collateral for a leveraged position
   */
  async adjustCollateral(
    sellOrderId: BigNumber,
    adjustmentAmount: BigNumber,
    currency: CurrencyType
  ): Promise<ContractTransaction> {
    this.requireSigner();
    const contract = this.getUniversalContract(currency);
    const takerAddress = await this.signer!.getAddress();
    return await contract.adjustCollateral(sellOrderId, takerAddress, adjustmentAmount);
  }

  /**
   * Get taker's position summary
   */
  async getTakerPosition(takerAddress: string, currency: CurrencyType): Promise<TakerPosition> {
    const storage = this.getTakerStorage(currency);
    const result = await storage.getTakerPosition(takerAddress);

    // Get detailed info for each sell order
    const sellOrders: SellOrderDetails[] = [];
    if (result.activeSellOrderIds && result.activeSellOrderIds.length > 0) {
      for (const sellOrderId of result.activeSellOrderIds) {
        try {
          const details = await this.getSellOrderDetails(sellOrderId, currency);
          sellOrders.push(details);
        } catch (error) {
          // Skip orders that fail to fetch
        }
      }
    }

    return {
      totalCollateral: result.totalCollateral,
      totalAmount: result.totalAmount,
      totalPremiumEarned: result.totalPremiumEarned,
      averageLeverage: result.averageLeverage,
      activeSellOrdersCount: result.activeSellOrdersCount,
      sellOrders
    };
  }

  // ===== MARKET MAKER OPERATIONS =====

  /**
   * Purchase a sell order to create an option
   */
  async purchaseSellOrder(
    sellOrderId: BigNumber,
    currency: CurrencyType
  ): Promise<{
    tx: ContractTransaction;
    optionId: BigNumber;
  }> {
    this.requireSigner();

    const contract = this.getUniversalContract(currency);
    const marketMakerAddress = await this.signer!.getAddress();

    // Get current premium
    const currentPremium = await this.getCurrentPremium(sellOrderId, currency);

    // Check and approve USDC if needed
    const allowance = await this.usdcToken.allowance(marketMakerAddress, contract.address);
    if (allowance.lt(currentPremium)) {
      const approveTx = await this.usdcToken.approve(contract.address, currentPremium);
      await approveTx.wait();
    }

    // Purchase the order
    const tx = await contract.purchaseOrder(sellOrderId, marketMakerAddress);
    const receipt = await tx.wait();

    // Extract option ID from events
    const event = receipt.events?.find((e: any) => e.event === 'OptionPurchased');
    const optionId = event?.args?.optionId;

    if (!optionId) {
      throw new Error('Failed to extract option ID from transaction');
    }

    return { tx, optionId };
  }

  /**
   * Get available sell orders
   */
  async getActiveSellOrders(
    currency: CurrencyType,
    offset: number = 0,
    limit: number = 50
  ): Promise<ActiveSellOrders> {
    const storage = this.getTakerStorage(currency);
    const result = await storage.getActiveSellOrders(offset, limit);

    const sellOrderIds = Array.isArray(result) ? result[0] : result.sellOrderIds || [];
    const total = Array.isArray(result) ? result[1] : result.total || BigNumber.from(0);

    // Fetch details for each order
    const orders: SellOrderDetails[] = [];
    for (const sellOrderId of sellOrderIds) {
      try {
        const details = await this.getSellOrderDetails(sellOrderId, currency);
        orders.push(details);
      } catch (error) {
        // Skip orders that fail to fetch
      }
    }

    return { orders, total };
  }

  /**
   * Get market maker's options
   */
  async getMarketMakerOptions(marketMakerAddress: string, currency: CurrencyType): Promise<MarketMakerPosition> {
    const storage = this.getTakerStorage(currency);
    const optionIds = await storage.getMarketMakerOptions(marketMakerAddress);

    const options: OptionDetails[] = [];
    let totalPremiumPaid = BigNumber.from(0);
    let activeCount = 0;

    for (const optionId of optionIds) {
      try {
        const details = await this.getOptionDetails(optionId, currency);
        options.push(details);
        totalPremiumPaid = totalPremiumPaid.add(details.premium);
        if (!details.exercised) {
          activeCount++;
        }
      } catch (error) {
        // Skip options that fail to fetch
      }
    }

    return {
      totalPremiumPaid,
      activeOptionsCount: BigNumber.from(activeCount),
      options
    };
  }

  /**
   * Settle an option at expiry
   */
  async settleOption(
    optionId: BigNumber,
    currency: CurrencyType
  ): Promise<{
    tx: ContractTransaction;
    result: SettleResult;
  }> {
    this.requireSigner();

    const contract = this.getUniversalContract(currency);
    const tx = await contract.settleOption(optionId);
    const receipt = await tx.wait();

    // Extract payout from events
    const event = receipt.events?.find((e: any) => e.event === 'OptionSettled');
    const payout = event?.args?.payout || BigNumber.from(0);
    const isInTheMoney = event?.args?.isInTheMoney || false;

    return {
      tx,
      result: { payout, wasInTheMoney: isInTheMoney }
    };
  }

  // ===== QUERY METHODS =====

  /**
   * Get sell order details
   */
  async getSellOrderDetails(sellOrderId: BigNumber, currency: CurrencyType): Promise<SellOrderDetails> {
    const storage = this.getTakerStorage(currency);
    return await storage.getSellOrderDetails(sellOrderId);
  }

  /**
   * Get option details
   */
  async getOptionDetails(optionId: BigNumber, currency: CurrencyType): Promise<OptionDetails> {
    const storage = this.getTakerStorage(currency);
    return await storage.getOptionDetails(optionId);
  }

  /**
   * Get current premium for a sell order (Dutch auction pricing)
   */
  async getCurrentPremium(sellOrderId: BigNumber, currency: CurrencyType): Promise<BigNumber> {
    const details = await this.getSellOrderDetails(sellOrderId, currency);

    // If already purchased, return the actual premium paid
    if (details.status === 1) {
      const optionDetails = await this.getOptionDetails(details.optionId, currency);
      return optionDetails.premium;
    }

    // Calculate Dutch auction price
    const now = Math.floor(Date.now() / 1000);
    const elapsed = now - details.createdAt;
    const duration = details.params.orderExpiry - details.createdAt;

    if (elapsed >= duration) {
      return details.params.endPremium;
    }

    // Linear decay from start to end premium
    const decay = details.params.startPremium
      .sub(details.params.endPremium)
      .mul(elapsed)
      .div(duration);

    return details.params.startPremium.sub(decay);
  }

  // ===== TOKEN OPERATIONS =====

  /**
   * Approve collateral token for sell order creation
   */
  async approveCollateral(amount: BigNumber, currency: CurrencyType): Promise<ContractTransaction> {
    this.requireSigner();
    const token = this.getToken(currency);
    const contract = this.getUniversalContract(currency);
    return await token.approve(contract.address, amount);
  }

  /**
   * Approve USDC for purchasing sell orders
   */
  async approveUSDC(amount: BigNumber, currency: CurrencyType): Promise<ContractTransaction> {
    this.requireSigner();
    const contract = this.getUniversalContract(currency);
    return await this.usdcToken.approve(contract.address, amount);
  }

  /**
   * Check collateral token balance and allowance
   */
  async checkCollateralRequirements(
    userAddress: string,
    requiredAmount: BigNumber,
    currency: CurrencyType
  ): Promise<{
    hasBalance: boolean;
    hasAllowance: boolean;
    balance: BigNumber;
    allowance: BigNumber;
  }> {
    const token = this.getToken(currency);
    const contract = this.getUniversalContract(currency);

    const balance = await token.balanceOf(userAddress);
    const allowance = await token.allowance(userAddress, contract.address);

    return {
      hasBalance: balance.gte(requiredAmount),
      hasAllowance: allowance.gte(requiredAmount),
      balance,
      allowance
    };
  }

  /**
   * Check USDC balance and allowance
   */
  async checkUSDCRequirements(
    userAddress: string,
    requiredAmount: BigNumber,
    currency: CurrencyType
  ): Promise<{
    hasBalance: boolean;
    hasAllowance: boolean;
    balance: BigNumber;
    allowance: BigNumber;
  }> {
    const contract = this.getUniversalContract(currency);

    const balance = await this.usdcToken.balanceOf(userAddress);
    const allowance = await this.usdcToken.allowance(userAddress, contract.address);

    return {
      hasBalance: balance.gte(requiredAmount),
      hasAllowance: allowance.gte(requiredAmount),
      balance,
      allowance
    };
  }
}
