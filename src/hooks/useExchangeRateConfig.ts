import { DEFAULT_ERROR, DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { useModal } from './useModal'
import { apiExchangeRateConfig } from '@/apis'
// import { useParams } from 'react-router-dom'
import type { AddExchangeRateConfig, FilterExchangeRateConfigList, UpdateExchangeRateConfig } from '@/types'
export const useExchangeRateConfig = () => {
  // const { id } = useParams()
  const queryClient = useQueryClient()
  const { handleCloseModal } = useModal()
  const initialDataList: FilterExchangeRateConfigList = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    baseCurrency: null,
    targetCurrency: null,
    status: null,
    orderBy: null,
    sortBy: null
  }

  const queryListExchangeRateConfigParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_EXCHANGE_RATE_CONFIG],
    queryFn: async (): Promise<FilterExchangeRateConfigList> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListExchangeRateConfig = (params: FilterExchangeRateConfigList) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_EXCHANGE_RATE_CONFIG], (old: FilterExchangeRateConfigList) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listExchangeRateConfig: () => ({
      queryKey: [KEY_QUERY.LIST_EXCHANGE_RATE_CONFIG, queryListExchangeRateConfigParams.data],
      queryFn: () => apiExchangeRateConfig.listExchangeRateConfig(queryListExchangeRateConfigParams.data),
      placeholderData: keepPreviousData
    }),

    getBaseRate: (currency: string) => ({
      queryKey: [KEY_QUERY.BASE_RATE, currency],
      queryFn: () => apiExchangeRateConfig.getBaseRate(currency as string),
      enabled: !!currency,
      placeholderData: keepPreviousData
    })
  }
  const mutationCreate = useMutation({
    mutationFn: (data: AddExchangeRateConfig) => apiExchangeRateConfig.addBaseRate(data),
    onSuccess: () => {
      message.success('Thêm mới thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_EXCHANGE_RATE_CONFIG] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  const mutationUpdate = useMutation({
    mutationFn: (data: { id: string; payload: UpdateExchangeRateConfig }) =>
      apiExchangeRateConfig.updateBaseRate(data.id, data.payload),
    onSuccess: () => {
      message.success('Cập nhật thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_EXCHANGE_RATE_CONFIG] })
    },
    onError: (error: any) => {
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })

  return {
    todoQuery,
    queryListExchangeRateConfigParams,
    handleChangeParamsListExchangeRateConfig,
    mutationCreate,
    mutationUpdate
  }
}
