import { DEFAULT_ERROR, DEFAULT_PAGE, DEFAULT_PAGE_SIZE, KEY_QUERY } from '@/constants'
import { apiTicket } from '@/apis'
import type { FilterListTicket, UpdateStatus } from '@/types'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { useModal } from './useModal'

export const useTicket = () => {
  const queryClient = useQueryClient()
  const { handleCloseModal } = useModal()
  const initialDataList: FilterListTicket = {
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE,
    search: null,
    status: null,
    type: null
  }
  const queryListTicketParams = useQuery({
    queryKey: [KEY_QUERY.PARAMS_LIST_TICKET],
    queryFn: async (): Promise<FilterListTicket> => {
      return initialDataList
    },
    initialData: { ...initialDataList }
  })

  const handleChangeParamsListTicket = (params: FilterListTicket) => {
    queryClient.setQueryData([KEY_QUERY.PARAMS_LIST_TICKET], (old: FilterListTicket) => {
      return {
        ...old,
        ...params
      }
    })
  }
  const todoQuery = {
    listTicket: () => ({
      queryKey: [KEY_QUERY.LIST_TICKET, queryListTicketParams.data],
      queryFn: () => apiTicket.listTicket(queryListTicketParams.data),
      placeholderData: keepPreviousData
    })
  }
  const mutationUpdateStatus = useMutation({
    mutationFn: (data: { id: string; payload: UpdateStatus }) => apiTicket.updateStatusTicket(data.id, data.payload),
    onSuccess: () => {
      message.success('Cập nhật thông tin thành công')
      handleCloseModal()
      queryClient.invalidateQueries({ queryKey: [KEY_QUERY.LIST_TICKET] })
    },
    onError: (error: any) => {
      console.log('error: ', error)
      message.error(error?.response.data.message || error?.data || DEFAULT_ERROR)
    }
  })
  return {
    todoQuery,
    queryListTicketParams,
    handleChangeParamsListTicket,
    mutationUpdateStatus
  }
}
