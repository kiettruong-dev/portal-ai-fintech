//node_modules
import { Col, Divider, Row, Tag, Typography } from 'antd'
import dayjs from 'dayjs'
import { use } from 'react'
//components
//hooks
//utils
//contexts
import { DataOrderContext } from '@/context'
//constants
import { DEFAULT_NULL, FORMAT_DATE } from '@/constants'
//styles
const { Text } = Typography
const DetailOrderTabsOther = () => {
  // -------------------------- VAR ---------------------------
  const { dataOrder: data } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Row gutter={[16, 8]}>
      <Col span={16}>
        <Text>Mã giao dịch</Text>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Text copyable={!!data?.providerTransactionId}>{data?.providerTransactionId || DEFAULT_NULL}</Text>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      <Col span={16}>
        <Text>Phương thức thanh toán</Text>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Tag color='blue' bordered={false} style={{ fontSize: 16, padding: '2px 6px', margin: 0 }}>
          {data?.paymentMethod.name}
        </Tag>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      <Col span={16}>
        <Text>Loại tiền</Text>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Text>{data?.paymentMethod.currency}</Text>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      {data?.expiredTime && (
        <>
          <Col span={16}>
            <Text>Hạn thanh toán</Text>
          </Col>
          <Col span={8} style={{ textAlign: 'right' }}>
            <Text>{dayjs(data?.expiredTime).format(FORMAT_DATE)}</Text>
          </Col>
        </>
      )}
    </Row>
  )
}
export default DetailOrderTabsOther
