import { KEY_QUERY, STATUS_ORDER } from '@/constants'
import { apiStatistical } from '@/apis'
import type { FilterStatisticalRevenue } from '@/types'
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'

export const useStatistical = (paymentGateway?: string | string[], method?: string[]) => {
  const queryClient = useQueryClient()
  const initialDataList: FilterStatisticalRevenue = {
    paymentGateway: paymentGateway,
    method: method,
    from: null,
    to: null,
    status: STATUS_ORDER.ORDER_DELIVERED
  }

  const queryStatisticalRevenueParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_STATISTICAL_REVENUE_SUMMARY],
    queryFn: async (): Promise<FilterStatisticalRevenue> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsStatisticalRevenue = (params: FilterStatisticalRevenue) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_STATISTICAL_REVENUE_SUMMARY], (old: FilterStatisticalRevenue) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    statisticalRevenue: () => ({
      queryKey: [
        KEY_QUERY.STATISTICAL_REVENUE_SUMMARY,
        queryStatisticalRevenueParams.data.paymentGateway,
        queryStatisticalRevenueParams.data.method,
        queryStatisticalRevenueParams.data.from,
        queryStatisticalRevenueParams.data.to
      ],
      queryFn: () => apiStatistical.revenue(queryStatisticalRevenueParams.data),
      placeholderData: keepPreviousData
    })
  }

  return {
    todoQuery,
    queryStatisticalRevenueParams,
    handleChangeParamsStatisticalRevenue
  }
}
