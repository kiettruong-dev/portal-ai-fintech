import api from '@/configs/axios'
import { API_URL } from './url'
import type {
  DetailCustomerResponse,
  FilterListCustomer,
  FilterListOrderByCustomer,
  ListCustomerResponse,
  ListOrderByCustomerResponse,
  StatisticalCustomerPurchaseResponse
} from '@/types'

export const apiCustomer = {
  listCustomer: async (params: FilterListCustomer): Promise<ListCustomerResponse> => {
    const response = await api.get(API_URL.CUSTOMER, { params })
    return response.data
  },
  detailCustomer: async (customerId: string): Promise<DetailCustomerResponse> => {
    const response = await api.get(`${API_URL.DETAIL_CUSTOMER.replace(':customerId', customerId)}`)
    return response.data
  },
  listOrderByCustomer: async (
    customerId: string,
    params: FilterListOrderByCustomer
  ): Promise<ListOrderByCustomerResponse> => {
    const response = await api.get(`${API_URL.LIST_ORDER_BY_CUSTOMER.replace(':customerId', customerId)}`, {
      params
    })
    return response.data
  },
  statisticalCustomerPurchase: async (customerId: string): Promise<StatisticalCustomerPurchaseResponse> => {
    const response = await api.get(`${API_URL.STATISTICAL_CUSTOMER_PURCHASE.replace(':customerId', customerId)}`)
    return response.data
  }
}
