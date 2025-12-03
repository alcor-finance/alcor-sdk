export const CONTRACTS = {
  WBTC: {
    UniversalOptionContract: '0x78EdE6eE163c723Ad148104e5341F9ed2Fa1B9d0',
    TakerStorage: '0x994b7091f3a327d8265757b8ADD10163dE1ad1bf',
    token: '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f'
  },
  WETH: {
    UniversalOptionContract: '0xf720A6a8fd74b62bBE0b2EA579d8ddFEeed4e935',
    TakerStorage: '0x3BC2Db144F60861c7793db4469b0DcCc0231902B',
    token: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1'
  },
  USDC: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831'
} as const;

export const CHAIN_CONFIG = {
  chainId: 42161,
  name: 'Arbitrum One',
  rpcUrl: 'https://arb1.arbitrum.io/rpc'
} as const;

// Minimal ABIs - only the functions we need
export const ABIS = {
  UniversalOptionContract: [
    'function createSellOrder(tuple(uint256 optionTypeId, uint256[] strikes, uint256 amount, uint256 expiry, uint256 startPremium, uint256 endPremium, uint256 orderExpiry) params, address taker, address referrer, uint256 collateralAmount) returns (tuple(uint256 sellOrderId, uint256 collateralRequired, uint256 leverageRatio))',
    'function purchaseOrder(uint256 sellOrderId, address marketMaker) returns (uint256)',
    'function settleOption(uint256 optionId) returns (tuple(uint256 payout, uint256 collateralReturned, bool isInTheMoney))',
    'function cancelOrder(uint256 sellOrderId)',
    'function adjustCollateral(uint256 sellOrderId, address taker, int256 adjustment)',
    'event SellOrderCreated(uint256 indexed sellOrderId, address indexed taker, uint256 indexed optionTypeId)',
    'event OptionPurchased(uint256 indexed optionId, uint256 indexed sellOrderId, address indexed marketMaker)',
    'event OptionSettled(uint256 indexed optionId, bool isInTheMoney, uint256 currentPrice, uint256 payout)'
  ],
  TakerStorage: [
    'function getSellOrderDetails(uint256 sellOrderId) view returns (tuple(tuple(uint256 optionTypeId, uint256[] strikes, uint256 expiry, uint256 amount, uint256 startPremium, uint256 endPremium, uint256 orderExpiry) params, address taker, address referrer, address marketMaker, uint256 createdAt, uint256 purchasedAt, uint8 status, uint256 optionId, tuple(bool isLeveraged, uint256 initialCollateral, uint256 currentCollateral, uint256 lastHealthCheck, uint256 liquidationPrice, uint256 liquidationReward, uint256 remainingCollateral, uint256 liquidatedAt) leverageInfo))',
    'function getOptionDetails(uint256 optionId) view returns (tuple(tuple(uint256 optionTypeId, uint256[] strikes, uint256 expiry, uint256 amount, uint256 startPremium, uint256 endPremium, uint256 orderExpiry) params, address taker, address marketMaker, uint256 purchasedAt, uint256 currentPrice, uint256 premium, bool exercised, uint256 exercisedAt, uint256 payout))',
    'function getTakerActiveSellOrders(address taker) view returns (uint256[])',
    'function getMarketMakerOptions(address marketMaker) view returns (uint256[])',
    'function getActiveSellOrders(uint256 offset, uint256 limit) view returns (uint256[], uint256)',
    'function getTakerPosition(address taker) view returns (tuple(uint256 totalCollateral, uint256 totalAmount, uint256 totalPremiumEarned, uint256 averageLeverage, uint256 activeSellOrdersCount, uint256[] activeSellOrderIds))'
  ],
  ERC20: [
    'function approve(address spender, uint256 amount) returns (bool)',
    'function allowance(address owner, address spender) view returns (uint256)',
    'function balanceOf(address account) view returns (uint256)',
    'function decimals() view returns (uint8)',
    'function symbol() view returns (string)'
  ]
} as const;
