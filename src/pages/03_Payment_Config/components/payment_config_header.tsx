//node_modules
import { Button, Flex, Typography } from 'antd'
import { FiPlus } from 'react-icons/fi'
//components
//hooks
import { useModal } from '@/hooks'
//utils
//contexts
//constants
import { KEY_MODAL } from '@/constants'
import { use } from 'react'
import { BreakPointContext } from '@/context'

//styles
const { Title } = Typography
const PaymentConfigHeader = () => {
  // -------------------------- VAR ---------------------------

  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleAddConfig = () => {
    handleOpenModal({
      type: KEY_MODAL.CREATE_PAYMENT_CONFIG,
      title: 'Thêm cấu hình thanh toán',
      open: true,
      propsModal: {
        width: 700
      }
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical={isMobile} gap={8} justify='space-between' align='center'>
      <Title level={2}>Cấu hình thanh toán</Title>
      <Flex vertical={isMobile} gap={8} align='center'>
        <Button
          style={{ width: isMobile ? '100%' : 'auto' }}
          onClick={handleAddConfig}
          icon={<FiPlus size={20} />}
          size='middle'
          type='primary'
        >
          Thêm cấu hình
        </Button>
      </Flex>
    </Flex>
  )
}

export default PaymentConfigHeader
