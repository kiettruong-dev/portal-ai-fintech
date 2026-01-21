import { KEY_QUERY } from '@/constants/keys'
import { KEY_MODAL } from '@/constants/keys'
import type { ModalType } from '@/types'
import { useQuery, useQueryClient } from '@tanstack/react-query'

export const useModal = () => {
  const queryClient = useQueryClient()
  const initialData: ModalType = {
    type: KEY_MODAL.NULL,
    open: false,
    title: '',
    propsModal: {},
    data: {}
  }
  const queryModal = useQuery<ModalType>({
    queryKey: [KEY_QUERY.DATA_MODAL],
    queryFn: async (): Promise<ModalType> => {
      return initialData
    },
    staleTime: Infinity,
    initialData
  })

  const handleOpenModal = (props: ModalType) => {
    queryClient.setQueryData([KEY_QUERY.DATA_MODAL], (old: ModalType) => {
      return {
        ...old,
        ...props,
        open: true
      }
    })
  }

  const handleCloseModal = () => {
    queryClient.setQueryData([KEY_QUERY.DATA_MODAL], (old: ModalType) => {
      return {
        ...old,
        open: false,
        type: KEY_MODAL.NULL,
        data: null
      }
    })
  }

  return {
    handleCloseModal,
    handleOpenModal,
    KEY_MODAL,
    queryModal: queryModal.data
  }
}
