//node_modules
//components
//hooks
//utils
//contexts
//constants

import { DataOrderContext } from '@/context'
import { formatMoney } from '@/utils'
import { Col, Divider, Row, Typography } from 'antd'
import { use } from 'react'

//styles
const { Text } = Typography
const DetailOrderTabsPayment = () => {
  // -------------------------- VAR ---------------------------
  const { dataOrder: data } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const totalQuantity = data?.orderItems.reduce((total, item) => total + item.quantity, 0)
  // -------------------------- MAIN --------------------------

  return (
    <Row gutter={[16, 8]}>
      <Col span={14}>
        <Text>Tổng tạm tính</Text>
      </Col>
      <Col span={4}>
        <Text>{totalQuantity} sản phầm</Text>
      </Col>
      <Col span={6} style={{ textAlign: 'right' }}>
        <Text>
          {formatMoney(data?.originalAmount.toFixed(2) || 0, 0, 18)} {data?.currency}
        </Text>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      <Col span={14}>
        <Text>Phí</Text>
      </Col>
      <Col span={10} style={{ textAlign: 'right' }}>
        <Text>
          {formatMoney(data?.feeAmount || 0)} {data?.currency}
        </Text>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      <Col span={14}>
        <Text>Tổng thanh toán</Text>
      </Col>
      <Col span={10} style={{ textAlign: 'right' }}>
        <Text strong>
          {formatMoney(data?.totalAmount.toFixed(2) || 0, 0, 18)} {data?.currency}
        </Text>
      </Col>
    </Row>
  )
}

export default DetailOrderTabsPayment
