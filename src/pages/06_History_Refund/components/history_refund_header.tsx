//node_modules
import { BreakPointContext } from '@/context'
import { Flex, Typography } from 'antd'
import { use } from 'react'
//components
//hooks
//utils
//contexts
//constants

//styles
const { Title } = Typography
const HistoryRefundHeader = () => {
  // -------------------------- VAR ---------------------------
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical={isMobile} gap={8} justify='space-between' align='center'>
      <Title level={2}>Lịch sử hoàn tiền</Title>
    </Flex>
  )
}

export default HistoryRefundHeader
