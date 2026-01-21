import type { BaseResponse, BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterExchangeRateConfigList extends PaginatedRequest {
  status?: string | null
  baseCurrency?: string | null
  targetCurrency?: string | null
  orderBy?: string | null
  sortBy?: string | null
}
export interface ExchangeRateConfigItem {
  id: string
  baseCurrency: string
  targetCurrency: string
  baseRate: number
  onTopType: string
  onTopValue: number
  finalRate: number
  fetchedRateAt: string
  updatedAt: string
  createdAt: string
  updatedBy: string | null
  metadata: any | null
  status: string
  updatedByUser: {
    id: string
    email: string
    fullName: string
    role: string
  } | null
}
export interface BaseRateItem {
  baseRate: number
  fetchedRateAt: string
}

export interface AddExchangeRateConfig {
  baseCurrency: string
  targetCurrency: string
  baseRate: number
  onTopType: string
  onTopValue: number
}
export interface UpdateExchangeRateConfig {
  baseCurrency?: string | null
  targetCurrency?: string | null
  baseRate?: number | null
  onTopValue?: number | null
  status?: string | null
}
export type ExchangeRateConfigListResponse = BaseResponseWithPagination<ExchangeRateConfigItem[]>
export type BaseRateResponse = BaseResponse<BaseRateItem>
export type ExchangeRateConfigResponse = BaseResponse<ExchangeRateConfigItem>
