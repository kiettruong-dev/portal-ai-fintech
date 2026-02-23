import type { BaseResponseWithPagination, PaginatedRequest } from './common'

export interface Bank {
  id: string
  name: string
  code: string
  bin: string
  status: string
  createdAt: string
  updatedAt: string
  metadata: any | null
}

export interface FilterListRefund extends PaginatedRequest {
  status?: string | null
  search?: string | null
  from?: string | null
  to?: string | null
}

export interface CreateRefund {
  requestId: string
  transferInfo: {
    accountName: string
    bankCode: string
    accountNumber: string
    accountType: string
  }
  reason: string
}

export interface CreateRefundPaypal {
  orderCode: string
  reason: string
}
export interface CreateRefundCrypto {
  requestId: string
  reason: string
  txHash: string
}

export interface RefundItem {
  accountNumber?: null
  amount?: number
  bankCode?: null
  code?: string
  createdAt?: string
  currency?: string
  customer?: {
    code: string
    fullName: string
    id: string
  }
  fullName?: null
  id: string
  message?: string
  metadata?: null
  order?: {
    code: string
    paymentId: string
    requestId: string
  }
  orderId?: number
  paymentMethod?: string
  providerTransactionId?: string
  reason?: string
  refunder?: {
    code: string
    email: string
    id: string
  }
  refundMethod?: string
  transferCreatedTime?: null
  transferId?: null
  transferStatus?: string
  transferStatusUpdatedBy?: string
  transferStatusUpdatedTime?: null
  type?: null
  updatedAt?: string
}

export type ListRefundResponse = BaseResponseWithPagination<RefundItem>
export type ListBankResponse = BaseResponseWithPagination<Bank[]>
