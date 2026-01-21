//node_modules
//components
//hooks
//utils
//contexts
//constants

import { BreakPointContext } from '@/context'
import { Flex, Typography } from 'antd'
import { use } from 'react'

//styles
const { Title } = Typography
const HistoryOrderHeader = () => {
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
      <Title level={2}>Lịch sử mua eSIM</Title>
    </Flex>
  )
}

export default HistoryOrderHeader
