//node_modules
//components
//hooks
//utils
//contexts
//constants

import { Button, Col, Divider, Flex, Row, Tooltip, Typography } from 'antd'
import { Wrapper } from '../styled'
import { DataOrderContext } from '@/context'
import { use } from 'react'
import { VscLinkExternal } from 'react-icons/vsc'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants'

//styles
const { Text, Title } = Typography
const DetailOrderCustomer = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const { dataOrder: data } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleViewCustomerDetail = () => {
    navigate(`${ROUTES.PRIVATE.ADMIN.DETAIL_CUSTOMER.replace(':id', data?.customer.id.toString() || '')}`)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Wrapper>
      <Flex justify='space-between' align='center'>
        <Title level={4} className='m-0'>
          Thông tin khách hàng
        </Title>
        <Tooltip title='Xem chi tiết khách hàng'>
          <Button onClick={handleViewCustomerDetail} type='text' icon={<VscLinkExternal />}></Button>
        </Tooltip>
      </Flex>
      <Row gutter={[32, 16]} style={{ marginTop: 16 }} align='top'>
        <Col span={24}>
          <Row gutter={[16, 16]}>
            <Col span={12}>Mã Khách Hàng:</Col>
            <Col span={12} style={{ textAlign: 'right' }}>
              <Tooltip title={data?.customer.code}>
                <Text style={{ minWidth: 100 }} ellipsis copyable={{ text: data?.customer.code || '' }}>
                  {data?.customer.code}
                </Text>
              </Tooltip>
            </Col>
            <Divider className='m-0' />
            <Col span={12}>Họ và Tên:</Col>
            <Col span={12} style={{ textAlign: 'right' }}>
              <Text>{data?.customer.fullName}</Text>
            </Col>
            <Divider className='m-0' />
            <Col span={8}>Email:</Col>
            <Col span={16} style={{ textAlign: 'right' }}>
              <Tooltip title={data?.customer.user.email}>
                <Text ellipsis copyable={data?.customer.user.email ? { text: data?.customer.user.email } : false}>
                  {data?.customer.user.email}
                </Text>
              </Tooltip>
            </Col>
            <Divider className='m-0' />
            <Col span={8}>Số điện thoại:</Col>
            <Col span={16} style={{ textAlign: 'right' }}>
              <Text copyable={data?.customer.phone ? { text: data?.customer.phone } : false}>
                {data?.customer.phone}
              </Text>
            </Col>
            <Divider className='m-0' />
            <Col span={8}>Địa chỉ:</Col>
            <Col span={16} style={{ textAlign: 'right' }}>
              <Tooltip title={data?.customer.address}>
                <Text copyable={data?.customer.address ? { text: data?.customer.address } : false}>
                  {data?.customer.address}
                </Text>
              </Tooltip>
            </Col>
            <Divider className='m-0' />
            <Col span={12}>Quốc gia:</Col>
            <Col span={12} style={{ textAlign: 'right' }}>
              <Text>{data?.customer.country}</Text>
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[16, 16]}></Row>
        </Col>
      </Row>
    </Wrapper>
  )
}

export default DetailOrderCustomer
