import type { OtcV3MarketDeployment } from "./types.js";
export declare const OTC_V3_ARBITRUM_WBTC_USDT: {
    readonly profile: "arbitrum-wbtc-usdt";
    readonly marketId: "WBTC/USDT";
    readonly chainId: 42161;
    readonly chainName: "arbitrum";
    readonly twapSeconds: 600;
    readonly baseAsset: {
        readonly symbol: "WBTC";
        readonly address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f";
        readonly decimals: 8;
    };
    readonly quoteAsset: {
        readonly symbol: "USDT";
        readonly address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9";
        readonly decimals: 6;
    };
    readonly contracts: {
        readonly priceSource: "0x45655aCC5E2603Ba5895314Ba5a114DC10Cb8449";
        readonly oracleFixing: "0xaBEC70b84EA148b1da7530c0bF56a1b53adF4Ec3";
        readonly tradeValidator: "0xce2FEFC1bb836069256EBB65A2A04270d22649aD";
        readonly factory: "0x058010eeBd3711ADC734dd072f946eB0FC7e8020";
        readonly accountDeployer: "0x86bBd7803187154AAe31047D56dF05E43cbB8473";
        readonly positionStoreDeployer: "0xaeC908A9AdD395519d94efe07A1dD7295468aEA1";
        readonly router: "0xDaE4D94d02cC541b6CE108D7D8830146c640B927";
        readonly lpVaultFactory: "0x11d0eb6193977f21A4d8306e6Ff4F1DCDe907e40";
    };
    readonly feeds: {
        readonly uniswapV3Pool: "0x5969EFddE3cF5C0D9a88aE51E47d721096A97203";
        readonly uniswapPoolFee: 500;
        readonly chainlinkPriceFeed: "0x6ce185860a4963106506C203335A2910413708e9";
        readonly sequencerUptimeFeed: "0xFdB631F5EE196F0ed6FAa767959853A9F217697D";
    };
    readonly setup: {
        readonly accountInitCodeHash: "0x613d12604e991c840403931d7579088592968f2b9b4db63bb33fb9408cc8186d";
        readonly positionStoreInitCodeHash: "0xc11993bdcbe035e77b8a28e2ab0c4bc141e495d367fbb891ffda9d1f496de8d4";
        readonly routerVersion: "0xc88715247d199fea72db0e220335b7fa6ef176454df6bdcf336645b72d36b6ca";
    };
};
export declare const OTC_V3_ARBITRUM_WETH_USDT: {
    readonly profile: "arbitrum-weth-usdt";
    readonly marketId: "WETH/USDT";
    readonly chainId: 42161;
    readonly chainName: "arbitrum";
    readonly twapSeconds: 600;
    readonly baseAsset: {
        readonly symbol: "WETH";
        readonly address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1";
        readonly decimals: 18;
    };
    readonly quoteAsset: {
        readonly symbol: "USDT";
        readonly address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9";
        readonly decimals: 6;
    };
    readonly contracts: {
        readonly priceSource: "0x40A45AB8bB0d65cED51Da87538940fcf7cB75008";
        readonly oracleFixing: "0xCE3BBbB255F7B70B94B26e6E1Fa91196bf94A7C6";
        readonly tradeValidator: "0xd7A0DB5459042F5C32FC1b80be9cde163402510C";
        readonly factory: "0x96614189AA6689A92a43f53327F3E92B00b812CC";
        readonly accountDeployer: "0x80ce91e239B51CAFD59B802D285d3590cb6df71A";
        readonly positionStoreDeployer: "0xAe818e0b6d943A93ecB41d97f96d0AD77283D329";
        readonly router: "0x3120e1b681Fc30d1614132320Aaecbe02Cc82237";
        readonly lpVaultFactory: "0xBB06685F579F8688883fAC774ac7593b7F7c2816";
    };
    readonly feeds: {
        readonly uniswapV3Pool: "0x641C00A822e8b671738d32a431a4Fb6074E5c79d";
        readonly uniswapPoolFee: 500;
        readonly chainlinkPriceFeed: "0x639Fe6ab55C921f74e7fac1ee960C0B6293ba612";
        readonly sequencerUptimeFeed: "0xFdB631F5EE196F0ed6FAa767959853A9F217697D";
    };
    readonly setup: {
        readonly accountInitCodeHash: "0x613d12604e991c840403931d7579088592968f2b9b4db63bb33fb9408cc8186d";
        readonly positionStoreInitCodeHash: "0xc11993bdcbe035e77b8a28e2ab0c4bc141e495d367fbb891ffda9d1f496de8d4";
        readonly routerVersion: "0xc88715247d199fea72db0e220335b7fa6ef176454df6bdcf336645b72d36b6ca";
    };
};
export declare const OTC_V3_MARKETS: readonly [{
    readonly profile: "arbitrum-wbtc-usdt";
    readonly marketId: "WBTC/USDT";
    readonly chainId: 42161;
    readonly chainName: "arbitrum";
    readonly twapSeconds: 600;
    readonly baseAsset: {
        readonly symbol: "WBTC";
        readonly address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f";
        readonly decimals: 8;
    };
    readonly quoteAsset: {
        readonly symbol: "USDT";
        readonly address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9";
        readonly decimals: 6;
    };
    readonly contracts: {
        readonly priceSource: "0x45655aCC5E2603Ba5895314Ba5a114DC10Cb8449";
        readonly oracleFixing: "0xaBEC70b84EA148b1da7530c0bF56a1b53adF4Ec3";
        readonly tradeValidator: "0xce2FEFC1bb836069256EBB65A2A04270d22649aD";
        readonly factory: "0x058010eeBd3711ADC734dd072f946eB0FC7e8020";
        readonly accountDeployer: "0x86bBd7803187154AAe31047D56dF05E43cbB8473";
        readonly positionStoreDeployer: "0xaeC908A9AdD395519d94efe07A1dD7295468aEA1";
        readonly router: "0xDaE4D94d02cC541b6CE108D7D8830146c640B927";
        readonly lpVaultFactory: "0x11d0eb6193977f21A4d8306e6Ff4F1DCDe907e40";
    };
    readonly feeds: {
        readonly uniswapV3Pool: "0x5969EFddE3cF5C0D9a88aE51E47d721096A97203";
        readonly uniswapPoolFee: 500;
        readonly chainlinkPriceFeed: "0x6ce185860a4963106506C203335A2910413708e9";
        readonly sequencerUptimeFeed: "0xFdB631F5EE196F0ed6FAa767959853A9F217697D";
    };
    readonly setup: {
        readonly accountInitCodeHash: "0x613d12604e991c840403931d7579088592968f2b9b4db63bb33fb9408cc8186d";
        readonly positionStoreInitCodeHash: "0xc11993bdcbe035e77b8a28e2ab0c4bc141e495d367fbb891ffda9d1f496de8d4";
        readonly routerVersion: "0xc88715247d199fea72db0e220335b7fa6ef176454df6bdcf336645b72d36b6ca";
    };
}, {
    readonly profile: "arbitrum-weth-usdt";
    readonly marketId: "WETH/USDT";
    readonly chainId: 42161;
    readonly chainName: "arbitrum";
    readonly twapSeconds: 600;
    readonly baseAsset: {
        readonly symbol: "WETH";
        readonly address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1";
        readonly decimals: 18;
    };
    readonly quoteAsset: {
        readonly symbol: "USDT";
        readonly address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9";
        readonly decimals: 6;
    };
    readonly contracts: {
        readonly priceSource: "0x40A45AB8bB0d65cED51Da87538940fcf7cB75008";
        readonly oracleFixing: "0xCE3BBbB255F7B70B94B26e6E1Fa91196bf94A7C6";
        readonly tradeValidator: "0xd7A0DB5459042F5C32FC1b80be9cde163402510C";
        readonly factory: "0x96614189AA6689A92a43f53327F3E92B00b812CC";
        readonly accountDeployer: "0x80ce91e239B51CAFD59B802D285d3590cb6df71A";
        readonly positionStoreDeployer: "0xAe818e0b6d943A93ecB41d97f96d0AD77283D329";
        readonly router: "0x3120e1b681Fc30d1614132320Aaecbe02Cc82237";
        readonly lpVaultFactory: "0xBB06685F579F8688883fAC774ac7593b7F7c2816";
    };
    readonly feeds: {
        readonly uniswapV3Pool: "0x641C00A822e8b671738d32a431a4Fb6074E5c79d";
        readonly uniswapPoolFee: 500;
        readonly chainlinkPriceFeed: "0x639Fe6ab55C921f74e7fac1ee960C0B6293ba612";
        readonly sequencerUptimeFeed: "0xFdB631F5EE196F0ed6FAa767959853A9F217697D";
    };
    readonly setup: {
        readonly accountInitCodeHash: "0x613d12604e991c840403931d7579088592968f2b9b4db63bb33fb9408cc8186d";
        readonly positionStoreInitCodeHash: "0xc11993bdcbe035e77b8a28e2ab0c4bc141e495d367fbb891ffda9d1f496de8d4";
        readonly routerVersion: "0xc88715247d199fea72db0e220335b7fa6ef176454df6bdcf336645b72d36b6ca";
    };
}];
export declare function getOtcV3Market(profile: string): OtcV3MarketDeployment;
export declare function getOtcV3MarketByChainAndPair(chainId: number, marketId: string): OtcV3MarketDeployment;
