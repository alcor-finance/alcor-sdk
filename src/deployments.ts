import type { OtcV3MarketDeployment } from "./types.js";

export const OTC_V3_ARBITRUM_WBTC_USDT = {
  profile: "arbitrum-wbtc-usdt",
  marketId: "WBTC/USDT",
  chainId: 42161,
  chainName: "arbitrum",
  twapSeconds: 600,
  baseAsset: {
    symbol: "WBTC",
    address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f",
    decimals: 8
  },
  quoteAsset: {
    symbol: "USDT",
    address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    decimals: 6
  },
  contracts: {
    priceSource: "0x45655aCC5E2603Ba5895314Ba5a114DC10Cb8449",
    oracleFixing: "0xaBEC70b84EA148b1da7530c0bF56a1b53adF4Ec3",
    tradeValidator: "0xce2FEFC1bb836069256EBB65A2A04270d22649aD",
    factory: "0x058010eeBd3711ADC734dd072f946eB0FC7e8020",
    accountDeployer: "0x86bBd7803187154AAe31047D56dF05E43cbB8473",
    positionStoreDeployer: "0xaeC908A9AdD395519d94efe07A1dD7295468aEA1",
    router: "0xDaE4D94d02cC541b6CE108D7D8830146c640B927",
    lpVaultFactory: "0x11d0eb6193977f21A4d8306e6Ff4F1DCDe907e40"
  },
  feeds: {
    uniswapV3Pool: "0x5969EFddE3cF5C0D9a88aE51E47d721096A97203",
    uniswapPoolFee: 500,
    chainlinkPriceFeed: "0x6ce185860a4963106506C203335A2910413708e9",
    sequencerUptimeFeed: "0xFdB631F5EE196F0ed6FAa767959853A9F217697D"
  },
  setup: {
    accountInitCodeHash:
      "0x613d12604e991c840403931d7579088592968f2b9b4db63bb33fb9408cc8186d",
    positionStoreInitCodeHash:
      "0xc11993bdcbe035e77b8a28e2ab0c4bc141e495d367fbb891ffda9d1f496de8d4",
    routerVersion:
      "0xc88715247d199fea72db0e220335b7fa6ef176454df6bdcf336645b72d36b6ca"
  }
} as const satisfies OtcV3MarketDeployment;

export const OTC_V3_ARBITRUM_WETH_USDT = {
  profile: "arbitrum-weth-usdt",
  marketId: "WETH/USDT",
  chainId: 42161,
  chainName: "arbitrum",
  twapSeconds: 600,
  baseAsset: {
    symbol: "WETH",
    address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
    decimals: 18
  },
  quoteAsset: {
    symbol: "USDT",
    address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    decimals: 6
  },
  contracts: {
    priceSource: "0x40A45AB8bB0d65cED51Da87538940fcf7cB75008",
    oracleFixing: "0xCE3BBbB255F7B70B94B26e6E1Fa91196bf94A7C6",
    tradeValidator: "0xd7A0DB5459042F5C32FC1b80be9cde163402510C",
    factory: "0x96614189AA6689A92a43f53327F3E92B00b812CC",
    accountDeployer: "0x80ce91e239B51CAFD59B802D285d3590cb6df71A",
    positionStoreDeployer: "0xAe818e0b6d943A93ecB41d97f96d0AD77283D329",
    router: "0x3120e1b681Fc30d1614132320Aaecbe02Cc82237",
    lpVaultFactory: "0xBB06685F579F8688883fAC774ac7593b7F7c2816"
  },
  feeds: {
    uniswapV3Pool: "0x641C00A822e8b671738d32a431a4Fb6074E5c79d",
    uniswapPoolFee: 500,
    chainlinkPriceFeed: "0x639Fe6ab55C921f74e7fac1ee960C0B6293ba612",
    sequencerUptimeFeed: "0xFdB631F5EE196F0ed6FAa767959853A9F217697D"
  },
  setup: {
    accountInitCodeHash:
      "0x613d12604e991c840403931d7579088592968f2b9b4db63bb33fb9408cc8186d",
    positionStoreInitCodeHash:
      "0xc11993bdcbe035e77b8a28e2ab0c4bc141e495d367fbb891ffda9d1f496de8d4",
    routerVersion:
      "0xc88715247d199fea72db0e220335b7fa6ef176454df6bdcf336645b72d36b6ca"
  }
} as const satisfies OtcV3MarketDeployment;

export const OTC_V3_MARKETS = [
  OTC_V3_ARBITRUM_WBTC_USDT,
  OTC_V3_ARBITRUM_WETH_USDT
] as const;

export function getOtcV3Market(profile: string): OtcV3MarketDeployment {
  const market = OTC_V3_MARKETS.find((entry) => entry.profile === profile);
  if (!market) throw new Error(`Unknown OTC V3 market profile: ${profile}`);
  return market;
}

export function getOtcV3MarketByChainAndPair(
  chainId: number,
  marketId: string
): OtcV3MarketDeployment {
  const normalizedMarketId = marketId.toUpperCase();
  const market = OTC_V3_MARKETS.find(
    (entry) => entry.chainId === chainId && entry.marketId === normalizedMarketId
  );
  if (!market) {
    throw new Error(`Unknown OTC V3 market: ${chainId}:${marketId}`);
  }
  return market;
}
