import { DEFAULT_ERROR, DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { useModal } from './useModal'
import { apiToken } from '@/apis'
// import { useParams } from 'react-router-dom'
import type { AddToken, FilterTokenList, UpdateToken } from '@/types/token'
export const useToken = () => {
  // const { id } = useParams()
  const queryClient = useQueryClient()
  const { handleCloseModal } = useModal()
  const initialDataList: FilterTokenList = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    chainIds: null,
    symbols: null,
    status: null
  }

  const queryListTokenParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_TOKEN],
    queryFn: async (): Promise<FilterTokenList> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListToken = (params: FilterTokenList) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_TOKEN], (old: FilterTokenList) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listToken: () => ({
      queryKey: [KEY_QUERY.LIST_TOKEN, queryListTokenParams.data],
      queryFn: () => apiToken.listToken(queryListTokenParams.data),
      placeholderData: keepPreviousData
    })
    // detailStaff: () => ({
    //   queryKey: [KEY_QUERY.DETAIL_STAFF, id],
    //   queryFn: () => apiStaff.detailStaff(id as string),
    //   enabled: !!id,
    //   placeholderData: keepPreviousData
    // })
  }
  const mutationCreate = useMutation({
    mutationFn: (data: AddToken) => apiToken.addToken(data),
    onSuccess: () => {
      message.success('Thêm mới thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_TOKEN] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  const mutationUpdate = useMutation({
    mutationFn: (data: { id: string; payload: UpdateToken }) => apiToken.updateToken(data.id, data.payload),
    onSuccess: () => {
      message.success('Cập nhật thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_TOKEN] })
    },
    onError: (error: any) => {
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })

  return {
    todoQuery,
    queryListTokenParams,
    handleChangeParamsListToken,
    mutationCreate,
    mutationUpdate
    // mutationUpdateStatus
  }
}
