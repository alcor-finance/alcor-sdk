# Yield Alcor Finance SDK

SDK for options trading on Arbitrum via Yield Alcor Finance.

## Features

- Sell call and straddle options (Takers deposit collateral, receive premium)
- Buy and settle options (Market Makers pay premium, receive options)
- WBTC and WETH collateral with USDC premiums
- Dutch auction pricing mechanism
- Leverage support (up to 5x for CALLs, 6x for STRADDLEs)

## Installation

```bash
npm install @alcor/yield-sdk ethers
```

## Quick Start

```typescript
import { ethers } from 'ethers';
import { YieldSDK } from '@alcor/yield-sdk';

const provider = new ethers.providers.JsonRpcProvider('https://arb1.arbitrum.io/rpc');
const wallet = new ethers.Wallet('YOUR_PRIVATE_KEY', provider);
const sdk = new YieldSDK(provider, wallet);
```

## Usage

### For Takers (Sell Options)

#### Create CALL Sell Order

```typescript
const now = Math.floor(Date.now() / 1000);
const { sellOrderId, tx } = await sdk.createSellOrder({
  optionType: 'CALL',
  currency: 'WBTC',
  strikes: [ethers.utils.parseUnits('104500', 8)], // Strike price
  amount: ethers.utils.parseUnits('0.001', 8), // 0.001 WBTC
  expiry: now + 7 * 24 * 60 * 60, // 7 days
  startPremium: ethers.utils.parseUnits('100', 6), // $100 USDC
  endPremium: ethers.utils.parseUnits('50', 6), // $50 USDC
  orderExpiry: now + 24 * 60 * 60 // 24 hours to fill
});
await tx.wait();
```

#### Check Order Status

```typescript
const orderDetails = await sdk.getSellOrderDetails(sellOrderId, 'WBTC');
const currentPremium = await sdk.getCurrentPremium(sellOrderId, 'WBTC');

console.log('Order Status:', orderDetails.status); // 0 = ACTIVE
console.log('Current Premium:', ethers.utils.formatUnits(currentPremium, 6));
```

### For Market Makers (Buy Options)

#### Browse Available Orders

```typescript
const { orders, total } = await sdk.getActiveSellOrders('WBTC', 0, 10);
console.log(`Found ${total} active orders`);
```

#### Purchase an Order

```typescript
// SDK handles USDC approval automatically
const { optionId, tx } = await sdk.purchaseSellOrder(sellOrderId, 'WBTC');
await tx.wait();
console.log('Option ID:', optionId.toString());
```

#### Settle at Expiry

```typescript
const { tx } = await sdk.settleOption(optionId, 'WBTC');
await tx.wait(); // Payout transferred if option is ITM
```

## Option Types

- **CALL**: Buyer has right to purchase at strike price (seller provides collateral, receives premium)
- **STRADDLE**: CALL + PUT at same strike (profit from any price movement away from strike)

## Dutch Auction Pricing

Premiums decrease linearly from `startPremium` to `endPremium` until `orderExpiry`:

```
currentPremium = startPremium - (startPremium - endPremium) × (timeElapsed / duration)
```

Use `getCurrentPremium()` to check the current price before purchasing.

## Additional Methods

```typescript
// Check collateral requirements
await sdk.checkCollateralRequirements(address, amount, 'WBTC');

// Get taker's active orders
await sdk.getTakerActiveSellOrders(takerAddress, 'WBTC');

// Get market maker's options
await sdk.getMarketMakerOptions(mmAddress, 'WBTC');

// Get option details
await sdk.getOptionDetails(optionId, 'WBTC');
```

## Documentation

- [FLOW.md](./FLOW.md) - Detailed system flow and contract addresses
- [tests/](./tests/) - Working integration test examples
