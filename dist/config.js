import { SECONDS_PER_YEAR, ZERO_ADDRESS, ZERO_HASH } from "./constants.js";
import { OTC_V3_ARBITRUM_WBTC_USDT, OTC_V3_ARBITRUM_WETH_USDT } from "./deployments.js";
import { parseWad, stringifyForJson } from "./units.js";
const DEFAULT_WBTC_STRIKE_GRID = {
    minStrike: parseWad("5000"),
    maxStrike: parseWad("400000"),
    spacing: parseWad("500")
};
const DEFAULT_WETH_STRIKE_GRID = {
    minStrike: parseWad("500"),
    maxStrike: parseWad("10000"),
    spacing: parseWad("50")
};
const DEFAULT_MARGIN = {
    lowerStressPriceBps: 8000,
    upperStressPriceBps: 12000,
    minMarginFloorBps: 1000,
    initialMarginBps: 12000,
    maintenanceMarginBps: 10000
};
const DEFAULT_CLOSEOUT = {
    closeoutRewardBps: 250,
    closeoutFeeBps: 50,
    gracePeriod: 900
};
const DEFAULT_LIMITS = {
    maxActiveExpiries: 20,
    maxActiveOptionBucketsPerExpiry: 100,
    maxActivePositions: 100,
    maxOptionLegsPerPackage: 5,
    maxForwardLegsPerPackage: 5
};
export function defaultStrikeGridForMarket(market) {
    if (market.marketId === "WBTC/USDT")
        return DEFAULT_WBTC_STRIKE_GRID;
    if (market.marketId === "WETH/USDT")
        return DEFAULT_WETH_STRIKE_GRID;
    throw new Error(`No default strike grid for market: ${market.marketId}`);
}
export function createDefaultPortfolioConfig(market, input) {
    const hasVolatilityOracle = input.volatilityOracle !== undefined &&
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
            oracleGasLimit: hasVolatilityOracle ? 500000 : 0,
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
export function createDefaultPortfolioConfigJson(market, input, spaces = 2) {
    return stringifyForJson(createDefaultPortfolioConfig(market, input), spaces);
}
export function createDefaultWbtcUsdtPortfolioConfig(input) {
    return createDefaultPortfolioConfig(OTC_V3_ARBITRUM_WBTC_USDT, input);
}
export function createDefaultWbtcUsdtPortfolioConfigJson(input, spaces = 2) {
    return stringifyForJson(createDefaultWbtcUsdtPortfolioConfig(input), spaces);
}
export function createDefaultWethUsdtPortfolioConfig(input) {
    return createDefaultPortfolioConfig(OTC_V3_ARBITRUM_WETH_USDT, input);
}
export function createDefaultWethUsdtPortfolioConfigJson(input, spaces = 2) {
    return stringifyForJson(createDefaultWethUsdtPortfolioConfig(input), spaces);
}
