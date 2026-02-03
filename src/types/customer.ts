import type { BaseResponse, BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterListCustomer extends PaginatedRequest {
  search?: string | null
  statusPurchase?: string | null
  status?: string | null
  method?: string | null
}

export interface FilterListOrderByCustomer extends PaginatedRequest {
  search?: string | null
  status?: string | null
}
export interface CustomerItem {
  address: null | string
  authMethod: string
  code: string
  country: null | string
  createdAt: string
  email: string
  fullName: string
  id: string
  lastLogin: string
  phone: null | string
  status: string
  statusPurchase: string
  updatedAt: string
  userId: string
}
export interface CustomerOrderItem {
  code: string
  createdAt: string
  currency: string
  customer: {
    code: string
    fullName: string
    id: string
  }
  description: string
  expiredTime: string
  feeAmount: number
  id: number
  orderItems: [
    {
      bundle: string
      createdAt: string
      description: string
      id: number
      metadata: null
      orderId: number
      orderReference: null | string
      price: number
      quantity: number
      updatedAt: string
    }
  ]
  originalAmount: number
  paymentMethod: {
    currency: string
    method: string
    name: string
  }
  status: string
  totalAmount: number
}

export interface StatisticalCustomerPurchase {
  lastOrder: {
    code: string
    createdAt: string
    id: number
    totalAmount: number
  }
  totalAmountOrdersPending: number
  totalAmountOrdersSuccess: number
  totalOrdersPending: number
  totalOrdersSuccess: number
}
export type ListCustomerResponse = BaseResponseWithPagination<CustomerItem>
export type DetailCustomerResponse = BaseResponse<CustomerItem>
export type ListOrderByCustomerResponse = BaseResponseWithPagination<CustomerOrderItem>
export type StatisticalCustomerPurchaseResponse = BaseResponse<StatisticalCustomerPurchase>
