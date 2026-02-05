import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { apiOrder } from '@/apis'
import type { FilterOrderList } from '@/types'
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'

export const useOrder = () => {
  const queryClient = useQueryClient()
  const { id } = useParams()
  const initialDataList: FilterOrderList = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    currency: null,
    search: null,
    method: null,
    status: null,
    from: null,
    to: null,
    paymentGateway: null
  }

  const queryListOrderParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_ORDER],
    queryFn: async (): Promise<FilterOrderList> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListOrder = (params: FilterOrderList) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_ORDER], (old: FilterOrderList) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listOrder: () => ({
      queryKey: [KEY_QUERY.LIST_ORDER, queryListOrderParams.data],
      queryFn: () => apiOrder.listOrder(queryListOrderParams.data),
      placeholderData: keepPreviousData
    }),
    detailOrder: () => ({
      queryKey: [KEY_QUERY.DETAIL_ORDER, id],
      queryFn: () => apiOrder.detailOrder(id as string),
      placeholderData: keepPreviousData,
      enabled: !!id
    }),
    historyStatusOrder: () => ({
      queryKey: [KEY_QUERY.HISTORY_STATUS_ORDER, id],
      queryFn: () => apiOrder.historyStatusOrder(id as string),
      placeholderData: keepPreviousData,
      enabled: !!id
    })
  }

  return {
    todoQuery,
    queryListOrderParams,
    handleChangeParamsListOrder
  }
}
