import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { apiCustomer } from '@/apis'
import type { FilterListCustomer } from '@/types'
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'

export const useCustomer = () => {
  const queryClient = useQueryClient()
  const initialDataList: FilterListCustomer = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    search: null,
    status: null,
    statusPurchase: null,
    method: null
  }
  const queryListCustomerParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_CUSTOMER],
    queryFn: async (): Promise<FilterListCustomer> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListCustomer = (params: FilterListCustomer) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_CUSTOMER], (old: FilterListCustomer) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listCustomer: () => ({
      queryKey: [KEY_QUERY.LIST_CUSTOMER, queryListCustomerParams.data],
      queryFn: () => apiCustomer.listCustomer(queryListCustomerParams.data),
      placeholderData: keepPreviousData
    })
  }

  return {
    todoQuery,
    queryListCustomerParams,
    handleChangeParamsListCustomer
  }
}
