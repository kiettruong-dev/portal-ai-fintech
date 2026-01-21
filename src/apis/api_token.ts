import api from '@/configs/axios'
import { API_URL } from './url'
import type { AddToken, TokenResponse, FilterTokenList, TokenListResponse, UpdateToken } from '@/types'

export const apiToken = {
  addToken: async (data: AddToken): Promise<TokenResponse> => {
    const response = await api.post(API_URL.TOKEN, data)
    return response.data
  },
  listToken: async (params: FilterTokenList): Promise<TokenListResponse> => {
    const response = await api.get(API_URL.TOKEN, { params })
    return response.data
  },
  updateToken: async (id: string, payload: UpdateToken): Promise<TokenResponse> => {
    const response = await api.put(`${API_URL.TOKEN}/${id}`, payload)
    return response.data
  }
}
