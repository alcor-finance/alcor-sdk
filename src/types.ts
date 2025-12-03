import { BigNumber } from 'ethers';

export type CurrencyType = 'WBTC' | 'WETH';

export type OptionType = 'CALL' | 'STRADDLE';

export const OPTION_TYPE_IDS = {
  WBTC: {
    CALL: 0,
    STRADDLE: 2
  },
  WETH: {
    CALL: 0,
    STRADDLE: 2
  }
} as const;

export interface SellOrderParams {
  optionTypeId: number;
  strikes: BigNumber[];
  amount: BigNumber;
  expiry: number;
  startPremium: BigNumber;
  endPremium: BigNumber;
  orderExpiry: number;
}

export interface CreateSellOrderOptions {
  optionType: OptionType;
  currency: CurrencyType;
  strikes: BigNumber[];
  amount: BigNumber;
  expiry: number;
  startPremium: BigNumber;
  endPremium: BigNumber;
  orderExpiry: number;
  collateralAmount?: BigNumber;
  referrer?: string;
}

export interface SellOrderDetails {
  params: SellOrderParams;
  taker: string;
  referrer: string;
  marketMaker: string;
  createdAt: number;
  purchasedAt: number;
  status: number;
  optionId: BigNumber;
  leverageInfo: {
    isLeveraged: boolean;
    initialCollateral: BigNumber;
    currentCollateral: BigNumber;
    lastHealthCheck: BigNumber;
    liquidationPrice: BigNumber;
    liquidationReward: BigNumber;
    remainingCollateral: BigNumber;
    liquidatedAt: BigNumber;
  };
}

export interface OptionDetails {
  params: SellOrderParams;
  taker: string;
  marketMaker: string;
  purchasedAt: BigNumber;
  currentPrice: BigNumber;
  premium: BigNumber;
  exercised: boolean;
  exercisedAt: BigNumber;
  payout: BigNumber;
}

export interface TakerPosition {
  totalCollateral: BigNumber;
  totalAmount: BigNumber;
  totalPremiumEarned: BigNumber;
  averageLeverage: BigNumber;
  activeSellOrdersCount: BigNumber;
  sellOrders: SellOrderDetails[];
}

export interface MarketMakerPosition {
  totalPremiumPaid: BigNumber;
  activeOptionsCount: BigNumber;
  options: OptionDetails[];
}

export interface ActiveSellOrders {
  orders: SellOrderDetails[];
  total: BigNumber;
}

export interface SettleResult {
  payout: BigNumber;
  wasInTheMoney: boolean;
}
