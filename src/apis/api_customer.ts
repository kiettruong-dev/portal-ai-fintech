import api from '@/configs/axios'
import { API_URL } from './url'
import type { FilterListCustomer, ListCustomerResponse } from '@/types'

export const apiCustomer = {
  listCustomer: async (params: FilterListCustomer): Promise<ListCustomerResponse> => {
    const response = await api.get(API_URL.CUSTOMER, { params })
    return response.data
  }
}
