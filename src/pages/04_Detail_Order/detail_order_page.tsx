//node_modules
import { use } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Col, Flex, Row } from 'antd'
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
import { ROUTES, STATUS_ORDER } from '@/constants'
//styles
import { Wrapper } from './styled'
import DetailOrderActivity from './components/detail_order_activity'
import { Breadcrumb } from '@/components'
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
    <Flex vertical gap={16}>
      <Breadcrumb
        currentTitle={data?.code || 'Chi Tiết Đơn Hàng'}
        preTitle='Danh Sách Đơn Hàng'
        router={`${ROUTES.PRIVATE.ADMIN.ROOT_ADMIN}`}
      />
      <Row gutter={[24, 24]}>
        <Col xs={24} md={15} xl={15}>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <Wrapper gap={16}>
                <DetailOrderHeader />
                <DetailOrderTabs />
              </Wrapper>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={9} xl={9}>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <DetailOrderCustomer />
            </Col>
            <Col span={24}>
              <DetailOrderActivity />
            </Col>
            {data?.status === STATUS_ORDER.ORDER_PAYMENT_SUCCESS && (
              <Col span={24}>
                <DetailOrderRefund />
              </Col>
            )}
          </Row>
        </Col>
      </Row>
    </Flex>
  )
}

export default DetailOrderPage
