import { ethers } from 'ethers';

// Test configuration
export const ANVIL_RPC = process.env.ANVIL_RPC || 'http://127.0.0.1:8545';
export const TAKER_PRIVATE_KEY = process.env.TAKER_PRIVATE_KEY!;
export const MARKET_MAKER_PRIVATE_KEY = process.env.MARKET_MAKER_PRIVATE_KEY!;

export const CURRENCY: 'WBTC' | 'WETH' = 'WBTC';
export const DECIMALS = CURRENCY === 'WBTC' ? 8 : 18;

// Contract addresses on Arbitrum
export const WBTC_ADDRESS = '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f';
export const USDC_ADDRESS = '0xaf88d065e77c8cC2239327C5EDb3A432268e5831';

// Whale addresses with large balances
export const WBTC_WHALE = '0x489ee077994B6658eAfA855C308275EAd8097C4A';
export const USDC_WHALE = '0x47c031236e19d024b42f8AE6780E44A573170703';

// Contract addresses
export const WBTC_UNIVERSAL_CONTRACT = '0x78EdE6eE163c723Ad148104e5341F9ed2Fa1B9d0';
export const WBTC_TAKER_STORAGE = '0x994b7091f3a327d8265757b8ADD10163dE1ad1bf';

// ERC20 ABI for balance and transfer
export const ERC20_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function decimals() view returns (uint8)'
];

/**
 * Setup test accounts by funding them with tokens
 */
export async function setupTestAccounts(
  provider: ethers.providers.JsonRpcProvider,
  takerAddress: string,
  marketMakerAddress: string
) {
  console.log('🔧 Setting up test accounts...');

  // Create contract instances
  const wbtcContract = new ethers.Contract(WBTC_ADDRESS, ERC20_ABI, provider);
  const usdcContract = new ethers.Contract(USDC_ADDRESS, ERC20_ABI, provider);

  // Check whale balances
  const wbtcWhaleBalance = await wbtcContract.balanceOf(WBTC_WHALE);
  const usdcWhaleBalance = await usdcContract.balanceOf(USDC_WHALE);

  console.log(`  WBTC Whale: ${ethers.utils.formatUnits(wbtcWhaleBalance, 8)} WBTC`);
  console.log(`  USDC Whale: ${ethers.utils.formatUnits(usdcWhaleBalance, 6)} USDC`);

  // Fund whale addresses with ETH for gas
  console.log('💰 Funding whales with ETH for gas...');
  await provider.send('anvil_setBalance', [
    WBTC_WHALE,
    ethers.utils.parseEther('10').toHexString()
  ]);
  await provider.send('anvil_setBalance', [
    USDC_WHALE,
    ethers.utils.parseEther('10').toHexString()
  ]);

  // Impersonate WBTC whale and fund taker
  await provider.send('anvil_impersonateAccount', [WBTC_WHALE]);

  const wbtcWhaleSigner = provider.getSigner(WBTC_WHALE);
  const wbtcWithSigner = wbtcContract.connect(wbtcWhaleSigner);

  const wbtcAmount = ethers.utils.parseUnits('0.1', 8); // 0.1 WBTC
  const wbtcTx = await wbtcWithSigner.transfer(takerAddress, wbtcAmount);
  await wbtcTx.wait();
  console.log(`  ✓ Transferred ${ethers.utils.formatUnits(wbtcAmount, 8)} WBTC to taker`);

  // Impersonate USDC whale and fund market maker
  await provider.send('anvil_impersonateAccount', [USDC_WHALE]);

  const usdcWhaleSigner = provider.getSigner(USDC_WHALE);
  const usdcWithSigner = usdcContract.connect(usdcWhaleSigner);

  const usdcAmount = ethers.utils.parseUnits('10000', 6); // 10,000 USDC
  const usdcTx = await usdcWithSigner.transfer(marketMakerAddress, usdcAmount);
  await usdcTx.wait();
  console.log(`  ✓ Transferred ${ethers.utils.formatUnits(usdcAmount, 6)} USDC to market maker`);

  // Verify final balances
  const takerWbtc = await wbtcContract.balanceOf(takerAddress);
  const mmUsdc = await usdcContract.balanceOf(marketMakerAddress);

  console.log(`  Taker WBTC: ${ethers.utils.formatUnits(takerWbtc, 8)} WBTC`);
  console.log(`  Market Maker USDC: ${ethers.utils.formatUnits(mmUsdc, 6)} USDC`);

  return { takerWbtc, mmUsdc };
}

/**
 * Check if contracts are deployed
 */
export async function checkContractDeployments(provider: ethers.providers.JsonRpcProvider) {
  console.log('🔍 Checking contract deployments...');
  const wbtcUniversalCode = await provider.getCode(WBTC_UNIVERSAL_CONTRACT);
  const wbtcTakerStorageCode = await provider.getCode(WBTC_TAKER_STORAGE);

  console.log(`  UniversalOption deployed: ${wbtcUniversalCode !== '0x'}`);
  console.log(`  TakerStorage deployed: ${wbtcTakerStorageCode !== '0x'}\n`);

  if (wbtcUniversalCode === '0x' || wbtcTakerStorageCode === '0x') {
    console.error('❌ Contracts not deployed on this fork!');
    console.error('   The contracts may not be deployed to Arbitrum mainnet yet.');
    console.error('   Tests cannot proceed without deployed contracts.\n');
    process.exit(1);
  }
}
