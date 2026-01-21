import type { BaseResponse, BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterTokenList extends PaginatedRequest {
  symbols?: string | null
  chainIds?: number | null
  status?: string | null
}

export interface TokenItem {
  id: string
  symbol: string
  tokenAddress: string
  chainId: number
  decimal: number
  minExchangeRate: number
  maxExchangeRate: number
  status: string
  paymentContract: string
  rpc: string
  isNative: boolean
  metadata: any | null
}

export interface AddToken {
  symbol: string
  tokenAddress: string
  chainId: number
  decimal: number
  minExchangeRate?: number | null
  maxExchangeRate?: number | null
  paymentContract?: string
  rpc: string
  isNative: boolean
}
export interface UpdateToken {
  tokenAddress?: string | null
  decimal?: number | null
  minExchangeRate?: number | null
  maxExchangeRate?: number | null
  paymentContract?: string | null
  rpc?: string | null
  isNative?: boolean | null
  status?: string | null
}
export type TokenResponse = BaseResponse<{
  id: string
  symbol: string
  tokenAddress: string
  chainId: number
}>
export type TokenListResponse = BaseResponseWithPagination<TokenItem[]>
