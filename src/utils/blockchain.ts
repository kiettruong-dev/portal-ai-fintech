import { symbol, chains } from '@/constants'
export const useChainName = (chainId: number | undefined | null) => {
  if (!chainId) return null
  const findChain = chains?.find((chain) => chain?.chainId === chainId)
  return findChain?.name
}

export const useSymbolName = (chainId: number | undefined | null) => {
  if (!chainId) return null
  const findSymbol = symbol[chainId]
  return findSymbol
}

export const useChainExplorer = (chainId: number | undefined | null) => {
  if (!chainId) return null
  const findChain = chains?.find((chain) => chain?.chainId === chainId)
  const explorers = findChain?.explorers
  return explorers?.length ? explorers[0]?.url : null
}

export const useHashLink = (chainId: number | undefined | null, hash: string | undefined | null) => {
  if (!chainId || !hash) return undefined
  const findChain = chains?.find((chain) => chain?.chainId === chainId)
  const explorers = findChain?.explorers
  return explorers?.length ? `${explorers[0]?.url}/tx/${hash}` : undefined
}
