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
const CustomerHeader = () => {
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
      <Title level={2}>Danh sách khách hàng</Title>
    </Flex>
  )
}

export default CustomerHeader
