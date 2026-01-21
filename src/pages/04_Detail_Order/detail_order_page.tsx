//node_modules
import { use } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Col, Row } from 'antd'
//components
import DetailOrderTabs from './components/detail_order_tabs'
import DetailOrderCustomer from './components/detail_order_customer'
import DetailOrderHeader from './components/detail_order_header'
import DetailOrderRefund from './components/detail_order_refund'
//hooks
import { useOrder } from '@/hooks'
//utils
//contexts
import { DataOrderContext } from '@/context'
//constants
import type { OrderDetailItem } from '@/types'
import { STATUS_ORDER } from '@/constants'
//styles
import { Wrapper } from './styled'
const DetailOrderPage = () => {
  // -------------------------- VAR ---------------------------
  const { setDataOrder } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery } = useOrder()
  const queryData = useQuery(todoQuery.detailOrder())

  const data = queryData.data?.data as OrderDetailItem
  setDataOrder(data)
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Row gutter={[24, 16]}>
      <Col xs={24} lg={16}>
        <Wrapper gap={16}>
          <DetailOrderHeader />
          <DetailOrderTabs />
        </Wrapper>
      </Col>
      <Col xs={24} lg={8}>
        <Row gutter={[16, 26]}>
          <Col span={24}>
            <DetailOrderCustomer />
          </Col>
          {data?.status === STATUS_ORDER.ORDER_BUY_ESIM_FAILED && (
            <Col span={24}>
              <DetailOrderRefund />
            </Col>
          )}
        </Row>
      </Col>
    </Row>
  )
}

export default DetailOrderPage
