//node_modules
//components
//hooks
//utils
//contexts
//constants

import { Col, Divider, Row, Tooltip, Typography } from 'antd'
import { Wrapper } from '../styled'
import { DataOrderContext } from '@/context'
import { use } from 'react'

//styles
const { Text, Title } = Typography
const DetailOrderCustomer = () => {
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
    <Wrapper>
      <Title level={4}>Thông tin khách hàng</Title>
      <Row gutter={[16, 16]} style={{ marginTop: 16 }} align='middle'>
        <Col span={12}>Họ và Tên</Col>
        <Col span={12} style={{ textAlign: 'right' }}>
          <Text>
            {data?.customer.firstName} {data?.customer.lastName}
          </Text>
        </Col>
        <Divider className='m-0' />
        <Col span={8}>Email</Col>
        <Col span={16} style={{ textAlign: 'right' }}>
          <Tooltip title={data?.customer.email}>
            <Text copyable={data?.customer.email ? { text: data?.customer.email } : false}>{data?.customer.email}</Text>
          </Tooltip>
        </Col>
        <Divider className='m-0' />
        <Col span={8}>Số điện thoại</Col>
        <Col span={16} style={{ textAlign: 'right' }}>
          <Text copyable={data?.customer.phone ? { text: data?.customer.phone } : false}>{data?.customer.phone}</Text>
        </Col>
        <Divider className='m-0' />
        <Col span={12}>Quốc gia</Col>
        <Col span={12} style={{ textAlign: 'right' }}>
          <Text>{data?.customer.country}</Text>
        </Col>
        <Divider className='m-0' />
        <Col span={8}>Địa chỉ</Col>
        <Col span={16} style={{ textAlign: 'right' }}>
          <Tooltip title={data?.customer.address}>
            <Text copyable={data?.customer.address ? { text: data?.customer.address } : false}>
              {data?.customer.address}
            </Text>
          </Tooltip>
        </Col>
      </Row>
    </Wrapper>
  )
}

export default DetailOrderCustomer
