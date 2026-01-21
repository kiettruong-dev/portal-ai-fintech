import api from '@/configs/axios'
import { API_URL } from './url'
import type {
  AddExchangeRateConfig,
  BaseRateResponse,
  ExchangeRateConfigListResponse,
  ExchangeRateConfigResponse,
  FilterExchangeRateConfigList,
  UpdateExchangeRateConfig
} from '@/types'

export const apiExchangeRateConfig = {
  listExchangeRateConfig: async (params: FilterExchangeRateConfigList): Promise<ExchangeRateConfigListResponse> => {
    const response = await api.get(API_URL.EXCHANGE_RATE_CONFIG, { params })
    return response.data
  },
  getBaseRate: async (currency: string): Promise<BaseRateResponse> => {
    const response = await api.get(`${API_URL.EXCHANGE_RATE_CONFIG}/${currency}`)
    return response.data
  },
  addBaseRate: async (data: AddExchangeRateConfig): Promise<ExchangeRateConfigResponse> => {
    const response = await api.post(API_URL.EXCHANGE_RATE_CONFIG, data)
    return response.data
  },
  updateBaseRate: async (id: string, payload: UpdateExchangeRateConfig): Promise<ExchangeRateConfigResponse> => {
    const response = await api.put(`${API_URL.EXCHANGE_RATE_CONFIG}/${id}`, payload)
    return response.data
  }
}
