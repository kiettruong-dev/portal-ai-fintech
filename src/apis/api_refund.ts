import api from '@/configs/axios'
import { API_URL } from './url'
import type {
  CreateRefund,
  CreateRefundCrypto,
  CreateRefundPaypal,
  FilterListRefund,
  ListBankResponse,
  ListRefundResponse
} from '@/types'

export const apiRefund = {
  listBank: async (): Promise<ListBankResponse> => {
    const response = await api.get(API_URL.BANKS)
    return response.data
  },
  createRefundGPay: async (data: CreateRefund): Promise<any> => {
    const response = await api.post(API_URL.REFUND_GPAY, data)
    return response.data
  },
  createRefundPaypal: async (data: CreateRefundPaypal): Promise<any> => {
    const response = await api.post(API_URL.REFUND_PAYPAL, data)
    return response.data
  },
  createRefundCrypto: async (data: CreateRefundCrypto): Promise<any> => {
    const response = await api.post(API_URL.REFUND_CRYPTO, data)
    return response.data
  },

  listRefund: async (params: FilterListRefund): Promise<ListRefundResponse> => {
    const response = await api.get(API_URL.REFUNDS, { params })
    return response.data
  }
}
