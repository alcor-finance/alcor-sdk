import { SECONDS_PER_YEAR, ZERO_ADDRESS, ZERO_HASH } from "./constants.js";
import {
  OTC_V3_ARBITRUM_WBTC_USDT,
  OTC_V3_ARBITRUM_WETH_USDT
} from "./deployments.js";
import type {
  Address,
  CloseoutConfig,
  Hex,
  LimitsConfig,
  MarginConfig,
  ModelConfig,
  OtcV3MarketDeployment,
  PortfolioConfig,
  StrikeGrid,
  UIntLike
} from "./types.js";
import { parseWad, stringifyForJson } from "./units.js";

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

const DEFAULT_WBTC_STRIKE_GRID: StrikeGrid = {
  minStrike: parseWad("5000"),
  maxStrike: parseWad("400000"),
  spacing: parseWad("500")
};

const DEFAULT_WETH_STRIKE_GRID: StrikeGrid = {
  minStrike: parseWad("500"),
  maxStrike: parseWad("10000"),
  spacing: parseWad("50")
};

const DEFAULT_MARGIN: MarginConfig = {
  lowerStressPriceBps: 8000,
  upperStressPriceBps: 12000,
  minMarginFloorBps: 1000,
  initialMarginBps: 12000,
  maintenanceMarginBps: 10000
};

const DEFAULT_CLOSEOUT: Omit<CloseoutConfig, "closeoutPolicyHash"> = {
  closeoutRewardBps: 250,
  closeoutFeeBps: 50,
  gracePeriod: 900
};

const DEFAULT_LIMITS: LimitsConfig = {
  maxActiveExpiries: 20,
  maxActiveOptionBucketsPerExpiry: 100,
  maxActivePositions: 100,
  maxOptionLegsPerPackage: 5,
  maxForwardLegsPerPackage: 5
};

export function defaultStrikeGridForMarket(
  market: OtcV3MarketDeployment
): StrikeGrid {
  if (market.marketId === "WBTC/USDT") return DEFAULT_WBTC_STRIKE_GRID;
  if (market.marketId === "WETH/USDT") return DEFAULT_WETH_STRIKE_GRID;
  throw new Error(`No default strike grid for market: ${market.marketId}`);
}

export function createDefaultPortfolioConfig(
  market: OtcV3MarketDeployment,
  input: DefaultPortfolioConfigInput
): PortfolioConfig {
  const hasVolatilityOracle =
    input.volatilityOracle !== undefined &&
    input.volatilityOracle !== ZERO_ADDRESS;

  return {
    core: {
      partyA: input.partyA,
      partyB: input.partyB,
      collateralToken: market.baseAsset.address,
      portfolioSalt: input.portfolioSalt,
      activationDeadline: input.activationDeadline ?? 0
    },
    strikeGrid: input.strikeGrid ?? defaultStrikeGridForMarket(market),
    margin: {
      ...DEFAULT_MARGIN,
      ...input.margin
    },
    model: {
      volatilityOracle: input.volatilityOracle ?? ZERO_ADDRESS,
      minVolBps: 1500,
      maxVolBps: 30000,
      partyAShortVolSpreadBps: 0,
      partyBShortVolSpreadBps: 0,
      longVolDiscountBps: 10000,
      oracleGasLimit: hasVolatilityOracle ? 500_000 : 0,
      maxModelAge: hasVolatilityOracle ? 3600 : 0,
      maxTimeToExpiry: SECONDS_PER_YEAR,
      modelDataHash: input.modelDataHash ?? ZERO_HASH,
      ...input.model
    },
    closeout: {
      ...DEFAULT_CLOSEOUT,
      ...input.closeout,
      closeoutPolicyHash: input.closeoutPolicyHash ?? ZERO_HASH
    },
    limits: {
      ...DEFAULT_LIMITS,
      ...input.limits
    },
    extraConfigHash: input.extraConfigHash ?? ZERO_HASH
  };
}

export function createDefaultPortfolioConfigJson(
  market: OtcV3MarketDeployment,
  input: DefaultPortfolioConfigInput,
  spaces = 2
): string {
  return stringifyForJson(createDefaultPortfolioConfig(market, input), spaces);
}

export function createDefaultWbtcUsdtPortfolioConfig(
  input: DefaultWbtcUsdtPortfolioConfigInput
): PortfolioConfig {
  return createDefaultPortfolioConfig(OTC_V3_ARBITRUM_WBTC_USDT, input);
}

export function createDefaultWbtcUsdtPortfolioConfigJson(
  input: DefaultWbtcUsdtPortfolioConfigInput,
  spaces = 2
): string {
  return stringifyForJson(createDefaultWbtcUsdtPortfolioConfig(input), spaces);
}

export function createDefaultWethUsdtPortfolioConfig(
  input: DefaultWethUsdtPortfolioConfigInput
): PortfolioConfig {
  return createDefaultPortfolioConfig(OTC_V3_ARBITRUM_WETH_USDT, input);
}

export function createDefaultWethUsdtPortfolioConfigJson(
  input: DefaultWethUsdtPortfolioConfigInput,
  spaces = 2
): string {
  return stringifyForJson(createDefaultWethUsdtPortfolioConfig(input), spaces);
}
