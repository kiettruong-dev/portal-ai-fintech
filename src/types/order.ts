import type { BaseResponse, BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterOrderList extends PaginatedRequest {
  from?: string | null
  to?: string | null
  status?: string | null
  currency?: string | null
  method?: string | null
  search?: string | null
  paymentGateway?: string | null
}
export interface Order {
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
  orderItems: OrderItems[]
  originalAmount: number
  paymentMethod: {
    currency: string
    method: string
    name: string
  }
  status: string
  totalAmount: number
  paymentId: string | null
  providerTransactionId: string | null
}
export interface OrderItems {
  bundle: string
  createdAt: string
  description: string
  id: number
  metadata: null
  orderId: number
  orderReference: null
  price: number
  quantity: number
  updatedAt: string
}

export type OrderDetailItem = Order & {
  orderItems: OrderItems[]
  customer: {
    id: string
    user: {
      email: string
    }
    firstName: string
    lastName: string
    country: string
    phone: string
    address: string
    status: string
    createdAt: string
    updatedAt: string
  }
}

export interface HistoryStatusOrder {
  createdAt: string
  fromStatus: null | string
  id: string
  note: string
  orderId: number
  source: string
  toStatus: string
}
export type OrderDetailResponse = BaseResponse<OrderDetailItem>
export type OrderListResponse = BaseResponseWithPagination<Order>
export type HistoryStatusOrderResponse = BaseResponse<HistoryStatusOrder[]>
