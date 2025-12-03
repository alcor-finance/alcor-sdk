# Yield Alcor Finance - System Flow

## Smart Contracts (Arbitrum Mainnet)

### WBTC
- **UniversalOptionContract**: `0x78EdE6eE163c723Ad148104e5341F9ed2Fa1B9d0`
- **TakerStorage**: `0x994b7091f3a327d8265757b8ADD10163dE1ad1bf`
- **Token**: `0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f` (8 decimals)

### WETH
- **UniversalOptionContract**: `0xf720A6a8fd74b62bBE0b2EA579d8ddFEeed4e935`
- **TakerStorage**: `0x3BC2Db144F60861c7793db4469b0DcCc0231902B`
- **Token**: `0x82aF49447D8a07e3bd95BD0d56f35241523fBab1` (18 decimals)

### USDC (Premium Currency)
- **Token**: `0xaf88d065e77c8cC2239327C5EDb3A432268e5831` (6 decimals)

## Core Flow

### Option Types

**optionTypeId** mapping:
- WBTC: `0` = CALL, `2` = STRADDLE
- WETH: `4` = CALL, `6` = STRADDLE

### 1. Taker Creates Sell Order

**Contract**: `UniversalOptionContract.createSellOrder(orderParams, taker, referrer, collateralAmount)`

The taker:
1. Specifies option parameters (type, strikes, expiry, amount)
2. Sets Dutch auction pricing (startPremium → endPremium over orderExpiry duration)
3. Deposits collateral (full or leveraged)
4. Optionally includes referrer address

**Collateral** is automatically approved by the SDK and transferred to the contract.

### 2. Dutch Auction Pricing

Premium decreases linearly over time:

```
currentPremium = startPremium - ((startPremium - endPremium) × timeElapsed / duration)
```

Where:
- `timeElapsed` = current time - order creation time
- `duration` = orderExpiry - order creation time

The SDK's `getCurrentPremium()` calculates this client-side.

### 3. Market Maker Purchases Order

**Contract**: `UniversalOptionContract.purchaseOrder(sellOrderId, marketMaker)`

The market maker:
1. Pays current premium in USDC (SDK handles approval)
2. Receives an option with unique `optionId`
3. Can settle at expiry for payout

### 4. Position Management

**Taker Operations:**
- `adjustCollateral(sellOrderId, taker, adjustmentAmount)` - Manage leverage
- `cancelOrder(sellOrderId)` - Cancel unpurchased orders
- Query `TakerStorage` for active positions

**Market Maker Operations:**
- Query `TakerStorage` for owned options
- Monitor expiry timestamps for settlement

### 5. Settlement at Expiry

**Contract**: `UniversalOptionContract.settleOption(optionId)`

At expiry:
1. Contract fetches current price from oracle
2. Calculates intrinsic value based on option type
3. Transfers payout to market maker (if ITM)
4. Returns collateral to taker

**Payouts:**
- **CALL**: `max(0, currentPrice - strikePrice) × amount`
- **STRADDLE**: `|currentPrice - strikePrice| × amount` (always non-negative)

## Contract Interface

### UniversalOptionContract (Write)
- `createSellOrder()` - Create sell order
- `purchaseOrder()` - Buy option
- `settleOption()` - Settle at expiry
- `cancelOrder()` - Cancel active order
- `adjustCollateral()` - Adjust position collateral

### TakerStorage (Read)
- `getSellOrderDetails()` - Get sell order info
- `getOptionDetails()` - Get option info
- `getTakerActiveSellOrders()` - Taker's active orders
- `getMarketMakerOptions()` - Market maker's options
- `getActiveSellOrders()` - Browse all orders
- `getTakerPosition()` - Position summary

## Leverage

Takers can deposit less collateral than the option amount:

- **Leverage Ratio**: `amount / collateralAmount`
- **Max Leverage**: 5x (CALL), 6x (STRADDLE)
- **Health Factor**: Monitored to prevent liquidation
- **Liquidation**: Triggered if health factor falls below threshold

Use `adjustCollateral()` to manage leveraged positions.

