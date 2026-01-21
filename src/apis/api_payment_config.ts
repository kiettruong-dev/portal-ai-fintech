import api from '@/configs/axios'
import { API_URL } from './url'
import type {
  AddPaymentConfig,
  FilterPaymentConfigList,
  PaymentConfigListResponse,
  PaymentConfigResponse,
  UpdatePaymentConfig
} from '@/types'

export const apiPaymentConfig = {
  addPaymentConfig: async (data: AddPaymentConfig): Promise<PaymentConfigResponse> => {
    const response = await api.post(API_URL.PAYMENT_CONFIG, data)
    return response.data
  },
  listPaymentConfig: async (params: FilterPaymentConfigList): Promise<PaymentConfigListResponse> => {
    const response = await api.get(API_URL.PAYMENT_CONFIG, { params })
    return response.data
  },
  updatePaymentConfig: async (id: string, payload: UpdatePaymentConfig): Promise<PaymentConfigResponse> => {
    const response = await api.put(`${API_URL.PAYMENT_CONFIG}/${id}`, payload)
    return response.data
  }
}
