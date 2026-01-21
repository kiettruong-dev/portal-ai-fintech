import api from '@/configs/axios'
import { API_URL } from './url'
import type { FilterListTicket, ListTicketResponse, UpdateStatus } from '@/types'

export const apiTicket = {
  listTicket: async (params: FilterListTicket): Promise<ListTicketResponse> => {
    const response = await api.get(API_URL.TICKET, { params })
    return response.data
  },
  updateStatusTicket: async (id: string, data: UpdateStatus): Promise<any> => {
    const response = await api.patch(`${API_URL.TICKET}/${id}`, data)
    return response.data
  }
}
