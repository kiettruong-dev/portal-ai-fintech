import type { BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterListCustomer extends PaginatedRequest {
  search?: string | null
  statusPurchase?: string | null
  status?: string | null
  method?: string | null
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
export type ListCustomerResponse = BaseResponseWithPagination<CustomerItem[]>
