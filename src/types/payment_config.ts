import type { BaseResponse, BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterPaymentConfigList extends PaginatedRequest {
  status?: string | null
  statusFee?: string | null
  name?: string | null
  method?: string | null
  currency?: string | null
}

export interface PaymentConfigItem {
  id: string
  name: string
  method: string
  currency: string
  minFee: string
  maxFee: string
  feePercent: string
  status: string
  isFeeActive: string
  createdAt: string
  updatedAt: string
  updatedBy: string | null
  updatedByUser: {
    id: string
    email: string
    fullName: string
    role: string
  } | null
}

export interface AddPaymentConfig {
  gateway: string
  method: string
  currency: string
  minFee: number
  maxFee: number
  feePercent: number
}
export interface UpdatePaymentConfig {
  gateway?: string | null
  method?: string | null
  currency?: string | null
  minFee?: number | null
  maxFee?: number | null
  feePercent?: number | null
  isFeeActive?: string | null
  status?: string | null
}

export type PaymentConfigResponse = BaseResponse<{
  id: string
  name: string
  method: string
  currency: string
}>

export type PaymentConfigListResponse = BaseResponseWithPagination<PaymentConfigItem[]>
