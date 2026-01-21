//node_modules
import { Flex, Typography } from 'antd'
import { use } from 'react'
//components
//hooks
//utils
//contexts
import { BreakPointContext } from '@/context'
//constants
//styles
const { Title } = Typography
const StatisticalHeader = () => {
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
      <Title level={2}>Thống kê doanh thu</Title>
    </Flex>
  )
}

export default StatisticalHeader
