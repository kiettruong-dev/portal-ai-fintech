import type { ModalProps } from 'antd'

export interface ModalType {
  type: string
  open?: boolean
  title: string
  data?: any
  propsModal?: ModalProps
}
