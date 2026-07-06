import { ZERO_ADDRESS, ZERO_HASH } from "./constants.js";
function toBigInt(value) {
    return typeof value === "bigint" ? value : BigInt(value);
}
export function emptyPremiumTransfer() {
    return {
        payer: ZERO_ADDRESS,
        receiver: ZERO_ADDRESS,
        startAmount: 0,
        endAmount: 0,
        startTime: 0,
        endTime: 0,
        premiumPolicyHash: ZERO_HASH
    };
}
export function fixedPremiumTransfer(input) {
    return {
        payer: input.payer,
        receiver: input.receiver,
        startAmount: input.amount,
        endAmount: input.amount,
        startTime: input.timestamp,
        endTime: input.timestamp,
        premiumPolicyHash: input.premiumPolicyHash ?? ZERO_HASH
    };
}
export function createEmptyPackageTrade(input) {
    return {
        portfolioId: input.portfolioId,
        configHash: input.configHash,
        nonce: input.nonce,
        deadline: input.deadline,
        optionDeltas: [],
        forwardDeltas: [],
        premium: emptyPremiumTransfer(),
        extraDataHash: input.extraDataHash ?? ZERO_HASH
    };
}
export function premiumAmountAt(premium, timestamp) {
    const startAmount = toBigInt(premium.startAmount);
    const endAmount = toBigInt(premium.endAmount);
    const startTime = toBigInt(premium.startTime);
    const endTime = toBigInt(premium.endTime);
    const currentTime = toBigInt(timestamp);
    if (currentTime <= startTime)
        return startAmount;
    if (currentTime >= endTime || endTime <= startTime)
        return endAmount;
    const elapsed = currentTime - startTime;
    const duration = endTime - startTime;
    if (endAmount >= startAmount) {
        return startAmount + ((endAmount - startAmount) * elapsed) / duration;
    }
    return startAmount - ((startAmount - endAmount) * elapsed) / duration;
}
