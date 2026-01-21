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
  orderBy?: string | null
  sortBy?: string | null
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
  requestId: string
  reason: string
}
export interface CreateRefundCrypto {
  requestId: string
  reason: string
  txHash: string
}

export interface RefundItem {
  id: string
  orderId: number
  amount: number
  currency: string
  refunder: string
  paymentMethod: string
  refundMethod: string
  accountNumber: string
  type: string
  fullName: string
  bankCode: string
  transferStatus: string
  message: string
  transferId: string
  gpayOrderId: string
  transferCreatedTime: string
  transferStatusUpdatedTime: string
  transferStatusUpdatedBy: string
  createdAt: string
  updatedAt: string
  reason: string | null
  txHash: string | null
  metadata: any | null
  User: {
    id: string
    email: string
    fullName: string
  }
  order: {
    id: number
    paymentId: string
    requestId: string
  }
}

export type ListRefundResponse = BaseResponseWithPagination<RefundItem[]>
export type ListBankResponse = BaseResponseWithPagination<Bank[]>
