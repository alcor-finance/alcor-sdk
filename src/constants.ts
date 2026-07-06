import type { Address, Hex } from "./types.js";

export const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as Address;

export const ZERO_HASH =
  "0x0000000000000000000000000000000000000000000000000000000000000000" as Hex;

export const WAD = 10n ** 18n;
export const BPS = 10_000;

export const OPTION_KIND_CALL = 0;
export const OPTION_KIND_PUT = 1;

export const SECONDS_PER_YEAR = 31_536_000;
