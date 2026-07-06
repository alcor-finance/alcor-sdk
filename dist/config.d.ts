import type { Address, CloseoutConfig, Hex, LimitsConfig, MarginConfig, ModelConfig, OtcV3MarketDeployment, PortfolioConfig, StrikeGrid, UIntLike } from "./types.js";
export interface DefaultPortfolioConfigInput {
    partyA: Address;
    partyB: Address;
    portfolioSalt: Hex;
    activationDeadline?: UIntLike;
    volatilityOracle?: Address;
    modelDataHash?: Hex;
    closeoutPolicyHash?: Hex;
    extraConfigHash?: Hex;
    strikeGrid?: StrikeGrid;
    margin?: Partial<MarginConfig>;
    model?: Partial<Omit<ModelConfig, "volatilityOracle" | "modelDataHash">>;
    closeout?: Partial<Omit<CloseoutConfig, "closeoutPolicyHash">>;
    limits?: Partial<LimitsConfig>;
}
export type DefaultWbtcUsdtPortfolioConfigInput = DefaultPortfolioConfigInput;
export type DefaultWethUsdtPortfolioConfigInput = DefaultPortfolioConfigInput;
export declare function defaultStrikeGridForMarket(market: OtcV3MarketDeployment): StrikeGrid;
export declare function createDefaultPortfolioConfig(market: OtcV3MarketDeployment, input: DefaultPortfolioConfigInput): PortfolioConfig;
export declare function createDefaultPortfolioConfigJson(market: OtcV3MarketDeployment, input: DefaultPortfolioConfigInput, spaces?: number): string;
export declare function createDefaultWbtcUsdtPortfolioConfig(input: DefaultWbtcUsdtPortfolioConfigInput): PortfolioConfig;
export declare function createDefaultWbtcUsdtPortfolioConfigJson(input: DefaultWbtcUsdtPortfolioConfigInput, spaces?: number): string;
export declare function createDefaultWethUsdtPortfolioConfig(input: DefaultWethUsdtPortfolioConfigInput): PortfolioConfig;
export declare function createDefaultWethUsdtPortfolioConfigJson(input: DefaultWethUsdtPortfolioConfigInput, spaces?: number): string;
