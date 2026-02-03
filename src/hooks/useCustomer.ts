import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { apiCustomer } from '@/apis'
import type { FilterListCustomer, FilterListOrderByCustomer } from '@/types'
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'

export const useCustomer = () => {
  const queryClient = useQueryClient()
  // -------------------------- VAR ---------------------------
  const initialDataList: FilterListCustomer = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    search: null,
    status: null,
    statusPurchase: null,
    method: null
  }
  const initialDataListOrderByCustomer: FilterListOrderByCustomer = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    search: null,
    status: null
  }
  // -------------------------- STATE -------------------------

  const queryListCustomerParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_CUSTOMER],
    queryFn: async (): Promise<FilterListCustomer> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })
  const queryListOrderByCustomerParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_ORDER_BY_CUSTOMER],
    queryFn: async (): Promise<FilterListOrderByCustomer> => {
      return initialDataListOrderByCustomer
    },
    initialData: { ...initialDataListOrderByCustomer }
  })
  // -------------------------- FUNCTIONS ---------------------

  const handleChangeParamsListCustomer = (params: FilterListCustomer) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_CUSTOMER], (old: FilterListCustomer) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const handleChangeParamsListOrderByCustomer = (params: FilterListOrderByCustomer) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_ORDER_BY_CUSTOMER], (old: FilterListOrderByCustomer) => {
      return {
        ...old,
        ...params
      }
    })
  }
  // -------------------------- HOOKS -------------------------
  const todoQuery = {
    listCustomer: () => ({
      queryKey: [KEY_QUERY.LIST_CUSTOMER, queryListCustomerParams.data],
      queryFn: () => apiCustomer.listCustomer(queryListCustomerParams.data),
      placeholderData: keepPreviousData
    }),
    detailCustomer: (customerId: string) => ({
      queryKey: [KEY_QUERY.DETAIL_CUSTOMER, customerId],
      queryFn: () => apiCustomer.detailCustomer(customerId)
    }),
    listOrderByCustomer: (customerId: string) => ({
      queryKey: [KEY_QUERY.LIST_ORDER_BY_CUSTOMER, customerId, queryListOrderByCustomerParams.data],
      queryFn: () => apiCustomer.listOrderByCustomer(customerId, queryListOrderByCustomerParams.data),
      placeholderData: keepPreviousData
    }),
    statisticalCustomerPurchase: (customerId: string) => ({
      queryKey: [KEY_QUERY.STATISTICAL_CUSTOMER_PURCHASE, customerId],
      queryFn: () => apiCustomer.statisticalCustomerPurchase(customerId)
    })
  }

  return {
    todoQuery,
    queryListCustomerParams,
    handleChangeParamsListCustomer,
    queryListOrderByCustomerParams,
    handleChangeParamsListOrderByCustomer
  }
}
