import api from '@/configs/axios'
import { API_URL } from './url'
import type { FilterOrderList, HistoryStatusOrderResponse, OrderDetailResponse, OrderListResponse } from '@/types'

export const apiOrder = {
  listOrder: async (params: FilterOrderList): Promise<OrderListResponse> => {
    const response = await api.get(API_URL.ORDER, { params })
    return response.data
  },
  detailOrder: async (id: string): Promise<OrderDetailResponse> => {
    const response = await api.get(`${API_URL.ORDER}/${id}`)
    return response.data
  },
  historyStatusOrder: async (id: string): Promise<HistoryStatusOrderResponse> => {
    const response = await api.get(`${API_URL.ORDER}/${id}/status`)
    return response.data
  }
}
