export declare function parseUnits(value: string, decimals: number): bigint;
export declare function formatUnits(value: bigint, decimals: number): string;
export declare function parseWad(value: string): bigint;
export declare function formatWad(value: bigint): string;
export declare function tokenToBaseWad(tokenAmount: bigint, tokenDecimals: number): bigint;
export declare function baseWadToToken(wadAmount: bigint, tokenDecimals: number): bigint;
export declare function parseBaseUnits(value: string, baseTokenDecimals: number): bigint;
export declare function formatBaseUnits(wadAmount: bigint, baseTokenDecimals: number): string;
export declare function stringifyForJson(value: unknown, spaces?: number): string;
