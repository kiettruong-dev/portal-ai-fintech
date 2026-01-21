//node_modules
import { useMemo } from 'react'
//components
import CreateRefundGPay from './create_refund_gpay'
import CreateRefundPaypal from './create_refund_paypal'
import CreateRefundCrypto from './create_refund_crypto'
//actions
import { useModal } from '@/hooks'
//selector
//function
//constants
import { KEY_METHOD_NAME } from '@/constants/keys'

//styled

const RootCreateRefund = () => {
  // -------------------------- VAR ---------------------------
  const { queryModal } = useModal()
  const { data } = queryModal
  const method = data?.method
  // -------------------------- STATE -------------------------
  // -------------------------- QUERY -------------------------
  // -------------------------- FUNCTION ----------------------

  const checkModal = (method: string) => {
    switch (method) {
      case KEY_METHOD_NAME.GPAY:
        return CreateRefundGPay
      case KEY_METHOD_NAME.PAYPAL:
        return CreateRefundPaypal
      case KEY_METHOD_NAME.CRYPTO:
        return CreateRefundCrypto
      default:
        return null
    }
  }
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------
  const WrapperModal = useMemo(() => checkModal(method), [method])
  if (!WrapperModal) return null
  // -------------------------- MAIN --------------------------
  return <WrapperModal />
}

export default RootCreateRefund
