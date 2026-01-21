import api from '@/configs/axios'
import { API_URL } from './url'
import type { FilterStatisticalRevenue, ResponseStatisticalRevenue } from '@/types'

export const apiStatistical = {
  revenue: async (params: FilterStatisticalRevenue): Promise<ResponseStatisticalRevenue> => {
    const response = await api.get(API_URL.STATISTICAL_REVENUE_SUMMARY, { params })
    return response.data
  }
}
