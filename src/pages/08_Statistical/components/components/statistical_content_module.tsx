//node_modules
//components
//hooks
//utils
//contexts
//constants

import { Col, Flex, Typography } from 'antd'
import { ModuleTotal, WrapperModuleTotal } from '../../styled'
import { formatMoney } from '@/utils'
import { TbMoneybag } from 'react-icons/tb'
import { IoDocumentTextOutline } from 'react-icons/io5'
import { useStatistical } from '@/hooks'
import { useQuery } from '@tanstack/react-query'

//styles
const { Title } = Typography
const StatisticalContentModule = ({ domain }: { domain: string }) => {
  // -------------------------- VAR ---------------------------
  const mapCurrency: Record<string, string> = {
    '.com.vn': 'VND',
    '.store': 'USD'
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery } = useStatistical()
  const queryData = useQuery(todoQuery.statisticalRevenue())
  const totalOrders = queryData.data?.totalOrders
  const totalRevenue = queryData.data?.totalRevenue
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <>
      <Col span={12}>
        <ModuleTotal>
          <Flex gap={16} vertical>
            <Title type='secondary' level={4}>
              Tổng doanh thu
            </Title>
            <Title level={3}>
              {formatMoney(Number(totalRevenue))} {mapCurrency[domain]}
            </Title>
          </Flex>
          <WrapperModuleTotal $bgColor='#e6f4ff' width={80} height={80}>
            <WrapperModuleTotal $bgColor='#bae0ffcb' width={60} height={60}>
              <TbMoneybag size={32} color='#4096ff' />
            </WrapperModuleTotal>
          </WrapperModuleTotal>
        </ModuleTotal>
      </Col>
      <Col span={12}>
        <ModuleTotal>
          <Flex gap={16} vertical>
            <Title type='secondary' level={4}>
              Tổng giao dịch
            </Title>
            <Title level={3}>{totalOrders}</Title>
          </Flex>
          <WrapperModuleTotal $bgColor='#fff2e8' width={80} height={80}>
            <WrapperModuleTotal $bgColor='#ffd8bfcb' width={60} height={60}>
              <IoDocumentTextOutline size={32} color='#ff7a45' />
            </WrapperModuleTotal>
          </WrapperModuleTotal>
        </ModuleTotal>
      </Col>
    </>
  )
}

export default StatisticalContentModule
