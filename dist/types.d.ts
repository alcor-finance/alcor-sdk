export type Address = `0x${string}`;
export type Hex = `0x${string}`;
export type UIntLike = bigint | number | string;
export type IntLike = bigint | number | string;
export interface CoreConfig {
    partyA: Address;
    partyB: Address;
    collateralToken: Address;
    portfolioSalt: Hex;
    activationDeadline: UIntLike;
}
export interface StrikeGrid {
    minStrike: UIntLike;
    maxStrike: UIntLike;
    spacing: UIntLike;
}
export interface MarginConfig {
    lowerStressPriceBps: number;
    upperStressPriceBps: number;
    minMarginFloorBps: number;
    initialMarginBps: number;
    maintenanceMarginBps: number;
}
export interface ModelConfig {
    volatilityOracle: Address;
    minVolBps: number;
    maxVolBps: number;
    partyAShortVolSpreadBps: number;
    partyBShortVolSpreadBps: number;
    longVolDiscountBps: number;
    oracleGasLimit: number;
    maxModelAge: UIntLike;
    maxTimeToExpiry: UIntLike;
    modelDataHash: Hex;
}
export interface CloseoutConfig {
    closeoutRewardBps: number;
    closeoutFeeBps: number;
    gracePeriod: UIntLike;
    closeoutPolicyHash: Hex;
}
export interface LimitsConfig {
    maxActiveExpiries: number;
    maxActiveOptionBucketsPerExpiry: number;
    maxActivePositions: number;
    maxOptionLegsPerPackage: number;
    maxForwardLegsPerPackage: number;
}
export interface PortfolioConfig {
    core: CoreConfig;
    strikeGrid: StrikeGrid;
    margin: MarginConfig;
    model: ModelConfig;
    closeout: CloseoutConfig;
    limits: LimitsConfig;
    extraConfigHash: Hex;
}
export interface PremiumTransfer {
    payer: Address;
    receiver: Address;
    startAmount: UIntLike;
    endAmount: UIntLike;
    startTime: UIntLike;
    endTime: UIntLike;
    premiumPolicyHash: Hex;
}
export interface OptionDelta {
    kind: number;
    expiry: UIntLike;
    strike: UIntLike;
    partyAAmountDelta: IntLike;
    legDataHash: Hex;
}
export interface ForwardDelta {
    expiry: UIntLike;
    partyASizeDelta: IntLike;
    deliveryPrice: UIntLike;
    legDataHash: Hex;
}
export interface PackageTrade {
    portfolioId: Hex;
    configHash: Hex;
    nonce: UIntLike;
    deadline: UIntLike;
    optionDeltas: OptionDelta[];
    forwardDeltas: ForwardDelta[];
    premium: PremiumTransfer;
    extraDataHash: Hex;
}
export declare enum PortfolioStatus {
    Uninitialized = 0,
    Active = 1,
    Closed = 2
}
export interface EmergencyCloseProposal {
    proposer: Address;
    partyAReceiver: Address;
    partyBReceiver: Address;
    partyATokenAmount: UIntLike;
    partyBTokenAmount: UIntLike;
}
export interface MarketToken {
    symbol: string;
    address: Address;
    decimals: number;
}
export interface OtcV3MarketDeployment {
    profile: string;
    marketId: string;
    chainId: number;
    chainName: string;
    twapSeconds: number;
    baseAsset: MarketToken;
    quoteAsset: MarketToken;
    contracts: {
        factory: Address;
        router: Address;
        oracleFixing: Address;
        tradeValidator: Address;
        priceSource: Address;
        accountDeployer: Address;
        positionStoreDeployer: Address;
        lpVaultFactory: Address;
    };
    feeds: {
        uniswapV3Pool: Address;
        uniswapPoolFee: number;
        chainlinkPriceFeed: Address;
        sequencerUptimeFeed: Address;
    };
    setup: {
        accountInitCodeHash: Hex;
        positionStoreInitCodeHash: Hex;
        routerVersion: Hex;
    };
}
