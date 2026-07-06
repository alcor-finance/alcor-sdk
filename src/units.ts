import { WAD } from "./constants.js";

export function parseUnits(value: string, decimals: number): bigint {
  if (!/^[0-9]+(?:\.[0-9]+)?$/.test(value)) {
    throw new Error(`Invalid decimal value: ${value}`);
  }
  const [whole, fraction = ""] = value.split(".");
  if (fraction.length > decimals) {
    throw new Error(`Too many decimal places for ${decimals} decimals`);
  }
  const padded = fraction.padEnd(decimals, "0");
  return BigInt(whole) * 10n ** BigInt(decimals) + BigInt(padded || "0");
}

export function formatUnits(value: bigint, decimals: number): string {
  const unit = 10n ** BigInt(decimals);
  const whole = value / unit;
  const fraction = value % unit;
  if (fraction === 0n) return whole.toString();
  const padded = fraction.toString().padStart(decimals, "0");
  return `${whole}.${padded.replace(/0+$/, "")}`;
}

export function parseWad(value: string): bigint {
  return parseUnits(value, 18);
}

export function formatWad(value: bigint): string {
  return formatUnits(value, 18);
}

export function tokenToBaseWad(
  tokenAmount: bigint,
  tokenDecimals: number
): bigint {
  return (tokenAmount * WAD) / 10n ** BigInt(tokenDecimals);
}

export function baseWadToToken(
  wadAmount: bigint,
  tokenDecimals: number
): bigint {
  return (wadAmount * 10n ** BigInt(tokenDecimals)) / WAD;
}

export function parseBaseUnits(
  value: string,
  baseTokenDecimals: number
): bigint {
  return tokenToBaseWad(parseUnits(value, baseTokenDecimals), baseTokenDecimals);
}

export function formatBaseUnits(
  wadAmount: bigint,
  baseTokenDecimals: number
): string {
  return formatUnits(baseWadToToken(wadAmount, baseTokenDecimals), baseTokenDecimals);
}

export function stringifyForJson(value: unknown, spaces = 2): string {
  return JSON.stringify(
    value,
    (_key, item) => (typeof item === "bigint" ? item.toString() : item),
    spaces
  );
}
