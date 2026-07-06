import type { Address, Hex, PackageTrade, PremiumTransfer, UIntLike } from "./types.js";
export declare function emptyPremiumTransfer(): PremiumTransfer;
export declare function fixedPremiumTransfer(input: {
    payer: Address;
    receiver: Address;
    amount: UIntLike;
    timestamp: UIntLike;
    premiumPolicyHash?: Hex;
}): PremiumTransfer;
export declare function createEmptyPackageTrade(input: {
    portfolioId: Hex;
    configHash: Hex;
    nonce: UIntLike;
    deadline: UIntLike;
    extraDataHash?: Hex;
}): PackageTrade;
export declare function premiumAmountAt(premium: PremiumTransfer, timestamp: UIntLike): bigint;
