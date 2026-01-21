//node_modules
import { Form, Modal } from 'antd'
import { useMemo } from 'react'
//components
import AddTokenModal from './add_token_modal'
import DetailTokenModal from './detail_token_modal'
import AddPaymentConfig from './add_payment_config'
import DetailPaymentConfig from './detail_payment_config'
import AddExchangeRate from './add_exchange_rate'
import DetailExchangeRate from './detail_exchange_rate'
import DetailTicket from './detail_ticket'
import { RootCreateRefund, RootDetailRefund } from './Refunds'
//actions
import { useModal } from '@/hooks'
//selector
//function
//constants
import { KEY_MODAL } from '@/constants'
import DetailCustomer from './detail_customer'
//styled

const RootModal = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  const { queryModal, handleCloseModal } = useModal()
  const { type, title, open, data, propsModal } = queryModal

  // -------------------------- STATE -------------------------
  // -------------------------- QUERY -------------------------
  // -------------------------- FUNCTION ----------------------
  const handleClose = () => {
    handleCloseModal()
    form.resetFields()
  }
  const checkModal = (modalType: string) => {
    switch (modalType) {
      case KEY_MODAL.CREATE_TOKEN:
        return AddTokenModal
      case KEY_MODAL.DETAIL_TOKEN:
        return DetailTokenModal
      case KEY_MODAL.CREATE_PAYMENT_CONFIG:
        return AddPaymentConfig
      case KEY_MODAL.DETAIL_PAYMENT_CONFIG:
        return DetailPaymentConfig
      case KEY_MODAL.CREATE_EXCHANGE_RATE:
        return AddExchangeRate
      case KEY_MODAL.DETAIL_EXCHANGE_RATE:
        return DetailExchangeRate
      case KEY_MODAL.CREATE_REFUND:
        return RootCreateRefund
      case KEY_MODAL.DETAIL_REFUND:
        return RootDetailRefund
      case KEY_MODAL.DETAIL_TICKET:
        return DetailTicket
      case KEY_MODAL.DETAIL_CUSTOMER:
        return DetailCustomer
      default:
        return null
    }
  }
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------
  const WrapperModal = useMemo(() => checkModal(type), [type])
  if (!WrapperModal) return null
  // -------------------------- MAIN --------------------------
  return (
    <Modal
      title={title}
      open={open}
      onCancel={handleClose}
      footer={false}
      centered
      getContainer={false}
      // maskClosable={false}
      {...propsModal}
    >
      <WrapperModal {...data} />
    </Modal>
  )
}

export default RootModal
