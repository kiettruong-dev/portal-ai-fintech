import { DEFAULT_ERROR, DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { apiPaymentConfig } from '@/apis'
import type { AddPaymentConfig, FilterPaymentConfigList, UpdatePaymentConfig } from '@/types'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { useModal } from './useModal'
export const usePaymentConfig = () => {
  const queryClient = useQueryClient()
  const { handleCloseModal } = useModal()
  const initialDataList: FilterPaymentConfigList = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    currency: null,
    name: null,
    method: null,
    status: null,
    statusFee: null
  }

  const queryListPaymentConfigParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_PAYMENT_CONFIG],
    queryFn: async (): Promise<FilterPaymentConfigList> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListPaymentConfig = (params: FilterPaymentConfigList) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_PAYMENT_CONFIG], (old: FilterPaymentConfigList) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listPaymentConfig: () => ({
      queryKey: [KEY_QUERY.LIST_PAYMENT_CONFIG, queryListPaymentConfigParams.data],
      queryFn: () => apiPaymentConfig.listPaymentConfig(queryListPaymentConfigParams.data),
      placeholderData: keepPreviousData
    })
  }
  const mutationCreate = useMutation({
    mutationFn: (data: AddPaymentConfig) => apiPaymentConfig.addPaymentConfig(data),
    onSuccess: () => {
      message.success('Thêm mới thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_PAYMENT_CONFIG] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  const mutationUpdate = useMutation({
    mutationFn: (data: { id: string; payload: UpdatePaymentConfig }) =>
      apiPaymentConfig.updatePaymentConfig(data.id, data.payload),
    onSuccess: () => {
      message.success('Cập nhật thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_PAYMENT_CONFIG] })
    },
    onError: (error: any) => {
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })

  return {
    todoQuery,
    queryListPaymentConfigParams,
    handleChangeParamsListPaymentConfig,
    mutationCreate,
    mutationUpdate
  }
}
