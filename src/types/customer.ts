import type { BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterListCustomer extends PaginatedRequest {
  search?: string | null
}
export interface CustomerItem {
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
  sites: string[]
}
export type ListCustomerResponse = BaseResponseWithPagination<CustomerItem[]>
