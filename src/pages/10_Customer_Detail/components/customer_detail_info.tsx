//node_modules
import { STATUS_CUSTOMER } from '@/constants/status/status_user'
import { Col, Flex, Row, Tag, Tooltip } from 'antd'
import Title from 'antd/es/typography/Title'
import Text from 'antd/es/typography/Text'
// import { FiEdit3 } from 'react-icons/fi'
import { GoDotFill } from 'react-icons/go'
//components
import { StatusCustomer, StatusPurchase } from '@/components'
//hooks
//utils
//contexts
//constants
import { DEFAULT_NULL } from '@/constants/common'
import type { CustomerItem } from '@/types'
//styles
const CustomerDetailInfo = ({ customer }: { customer: CustomerItem | undefined }) => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex gap={32} vertical>
      <Flex justify='space-between' align='center'>
        <Flex align='center' gap={16}>
          <Title level={3}>{customer?.fullName}</Title>
          {customer?.createdAt &&
            new Date(customer.createdAt).getTime() > Date.now() - 30 * 24 * 60 * 60 * 1000 &&
            customer.status !== STATUS_CUSTOMER.PENDING && (
              <Tooltip placement='top' title='Khách hàng mới trong 30 ngày qua'>
                <Tag
                  color='cyan'
                  style={{ display: 'flex', alignItems: 'center' }}
                  bordered={false}
                  icon={<GoDotFill color='#13c2c2' size={10} />}
                >
                  Khách Hàng Mới
                </Tag>
              </Tooltip>
            )}
        </Flex>
        {/* <Tooltip placement='left' title={'Chỉnh sửa thông tin khách hàng'}>
          <Button type='text' size='middle' icon={<FiEdit3 size={23} />}></Button>
        </Tooltip> */}
      </Flex>
      <Row gutter={[32, 16]}>
        <Col lg={12} xxl={4}>
          <Flex vertical gap={6}>
            <Text type='secondary'>Mã khách hàng:</Text>
            <Text copyable>{customer?.code}</Text>
          </Flex>
        </Col>
        <Col lg={12} xxl={4}>
          <Flex vertical gap={6}>
            <Text type='secondary'>Địa chỉ email:</Text>
            <Tooltip placement='top' title={customer?.email}>
              <Text copyable ellipsis>
                {customer?.email}
              </Text>
            </Tooltip>
          </Flex>
        </Col>
        <Col lg={12} xxl={4}>
          <Flex vertical gap={6}>
            <Text type='secondary'>Số điện thoại:</Text>
            <Text copyable={!!customer?.phone}>{customer?.phone || DEFAULT_NULL}</Text>
          </Flex>
        </Col>
        <Col lg={12} xxl={4}>
          <Flex vertical gap={6}>
            <Text type='secondary'>Địa chỉ:</Text>
            <Tooltip
              placement='top'
              title={`${customer?.address || DEFAULT_NULL}, ${customer?.country || DEFAULT_NULL}`}
            >
              <Text ellipsis>
                {customer?.address || DEFAULT_NULL}, {customer?.country || DEFAULT_NULL}
              </Text>
            </Tooltip>
          </Flex>
        </Col>
        <Col lg={12} xxl={4}>
          <Flex vertical gap={6}>
            <Text type='secondary'>Trạng thái:</Text>
            <StatusCustomer upperCase status={customer?.status as string} variant='tag'></StatusCustomer>
          </Flex>
        </Col>
        <Col lg={12} xxl={4}>
          <Flex vertical gap={6}>
            <Text type='secondary'>Trạng thái mua hàng:</Text>
            <StatusPurchase upperCase status={customer?.statusPurchase as string} variant='tag'></StatusPurchase>
          </Flex>
        </Col>
      </Row>
    </Flex>
  )
}

export default CustomerDetailInfo
