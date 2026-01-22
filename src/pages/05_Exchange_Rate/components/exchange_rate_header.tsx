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
const ExchangeRateHeader = () => {
  // -------------------------- VAR ---------------------------
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleAddConfig = () => {
    handleOpenModal({
      type: KEY_MODAL.CREATE_EXCHANGE_RATE,
      title: 'Thêm cấu hình tỷ giá',
      open: true,
      propsModal: {
        width: 500
      }
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical={isMobile} gap={8} justify='space-between' align='center'>
      <Title level={2}>Cấu hình tỷ giá</Title>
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
  )
}

export default ExchangeRateHeader
