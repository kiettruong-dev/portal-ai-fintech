//node_modules
import { Col, Divider, Row, Typography } from 'antd'
import dayjs from 'dayjs'
//components
import { StatusCommon } from '../Status'
//hooks
import { useModal } from '@/hooks'
//utils
import { useSortText } from '@/utils'
//contexts
//constants
import { DEFAULT_NULL, FORMAT_DATE } from '@/constants'
//styles
const { Text } = Typography
const DetailCustomer = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { queryModal } = useModal()
  const { data } = queryModal
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Row gutter={[16, 16]}>
      <Col span={12}>Mã khách hàng</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{useSortText(data?.id, 6, 6)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Họ và tên khách hàng</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>
          {data?.firstName} {data?.lastName}
        </Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Email khách hàng</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.email}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Số điện thoại</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{data?.phone || DEFAULT_NULL}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Địa chỉ</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{data?.address || DEFAULT_NULL}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Quốc gia</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{data?.country || DEFAULT_NULL}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Ngày tạo</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data?.createdAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Trạng thái</Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <StatusCommon status={data?.status} variant='tag' />
      </Col>
    </Row>
  )
}

export default DetailCustomer
