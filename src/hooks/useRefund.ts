import { DEFAULT_ERROR, DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { apiRefund } from '@/apis'
import type { CreateRefund, CreateRefundCrypto, CreateRefundPaypal, FilterListRefund } from '@/types'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { useModal } from './useModal'

export const useRefund = () => {
  const queryClient = useQueryClient()
  const { handleCloseModal } = useModal()
  const initialDataList: FilterListRefund = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    search: null,
    status: null,
    orderBy: null,
    sortBy: null
  }
  const queryListRefundParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_REFUND],
    queryFn: async (): Promise<FilterListRefund> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListRefund = (params: FilterListRefund) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_REFUND], (old: FilterListRefund) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listBanks: () => ({
      queryKey: [KEY_QUERY.BANKS],
      queryFn: () => apiRefund.listBank(),
      placeholderData: keepPreviousData
    }),
    listRefund: () => ({
      queryKey: [KEY_QUERY.LIST_REFUND, queryListRefundParams.data],
      queryFn: () => apiRefund.listRefund(queryListRefundParams.data),
      placeholderData: keepPreviousData
    })
  }
  const mutationRefundGPay = useMutation({
    mutationFn: (data: CreateRefund) => apiRefund.createRefundGPay(data),
    onSuccess: () => {
      message.success('Tạo lệnh hoàn tiền thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.DETAIL_ORDER] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  const mutationRefundPaypal = useMutation({
    mutationFn: (data: CreateRefundPaypal) => apiRefund.createRefundPaypal(data),
    onSuccess: () => {
      message.success('Tạo lệnh hoàn tiền thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.DETAIL_ORDER] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  const mutationRefundCrypto = useMutation({
    mutationFn: (data: CreateRefundCrypto) => apiRefund.createRefundCrypto(data),
    onSuccess: () => {
      message.success('Tạo lệnh hoàn tiền thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.DETAIL_ORDER] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  return {
    todoQuery,
    mutationRefundGPay,
    mutationRefundPaypal,
    mutationRefundCrypto,
    queryListRefundParams,
    handleChangeParamsListRefund
  }
}
