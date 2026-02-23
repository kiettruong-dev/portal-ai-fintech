//node_modules
import { useMemo } from 'react'
//components
import CreateRefundPaypal from './create_refund_paypal'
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
      case KEY_METHOD_NAME.PAYPAL:
        return CreateRefundPaypal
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
