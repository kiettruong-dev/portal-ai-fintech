import type { Chain } from 'wagmi/chains'

export const bscTestnet: Chain = {
  id: 97,
  name: 'Binance Smart Chain Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Binance Coin',
    symbol: 'tBNB'
  },
  rpcUrls: {
    public: { http: ['https://bsc-testnet.publicnode.com'] },
    default: { http: ['https://bsc-testnet.publicnode.com'] }
  },
  blockExplorers: {
    default: { name: 'BscScan', url: 'https://testnet.bscscan.com' }
  },
  testnet: true
}
