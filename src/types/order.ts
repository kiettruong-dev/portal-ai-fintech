import type { BaseResponse, BaseResponseWithPagination, PaginatedRequest } from './common'
import type { PaymentConfigItem } from './payment_config'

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
  id: number
  customerId: string
  createdAt: string
  updatedAt: string
  totalAmount: number
  description: string
  status: string
  currency: string
  paymentMethod: string
  paymentConfig: Pick<PaymentConfigItem, 'currency' | 'method' | 'name'>
  paymentUrl: string
  paymentId: string
  expiredTime: string
  requestId: string
  gpayTransId: string | null
  originalAmount: number | null
  feeAmount: number
  chainId: number | null
  txHash: string | null
  metadata: any | null
}
export interface OrderItems {
  id: number
  orderId: number
  bundle: string
  quantity: number
  price: number
  description: string
  createdAt: string
  updatedAt: string
  orderReference: any | null
  metadata: any | null
}

export type OrderDetailItem = Order & {
  orderItems: OrderItems[]
  customer: {
    id: string
    email: string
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
export type OrderDetailResponse = BaseResponse<OrderDetailItem>
export type OrderListResponse = BaseResponseWithPagination<Order[]>
