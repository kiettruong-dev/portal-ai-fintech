//node_modules
import { useMemo } from 'react'
import Link from 'antd/es/typography/Link'
import { useNavigate } from 'react-router-dom'
import { Col, Divider, Row, Tooltip, Typography } from 'antd'
import dayjs from 'dayjs'
//components
import DetailRefundPayPal from './detail_refund_paypal'
import { StatusRefund } from '../../../Status'
//actions
import { useModal } from '@/hooks'
//selector
//function
import { formatMoney, useSortText } from '@/utils'
//constants
import { FORMAT_DATE, REFUND_METHOD, ROUTES } from '@/constants'

//styled
const { Text } = Typography
const RootDetailRefund = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const { queryModal, handleCloseModal } = useModal()
  const { data } = queryModal
  const refundMethod = data?.refundMethod
  // -------------------------- STATE -------------------------
  // -------------------------- QUERY -------------------------
  // -------------------------- FUNCTION ----------------------
  const handleNavigateOrder = () => {
    navigate(`${ROUTES.PRIVATE.ADMIN.DETAIL_ORDER.replace(':id', data?.orderId)}`)
    handleCloseModal()
  }
  const handleNavigateCustomer = () => {
    navigate(`${ROUTES.PRIVATE.ADMIN.DETAIL_CUSTOMER.replace(':id', data?.customer.id)}`)
    handleCloseModal()
  }
  const checkModal = (method: string) => {
    switch (method) {
      case REFUND_METHOD.PAYPAL_REFUND:
        return DetailRefundPayPal
      default:
        return null
    }
  }
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------
  const MetaDataModal = useMemo(() => checkModal(refundMethod), [refundMethod])
  if (!MetaDataModal) return null
  // -------------------------- MAIN --------------------------
  return (
    <Row gutter={[16, 16]}>
      <Col span={12}>
        <Text>Ngày tạo</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data?.createdAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Mã đơn hoàn</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable={{ text: data?.code }}>{useSortText(data.code, 6, 6)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Mã đơn mua ESim</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable={{ text: data?.order.code }}>
          <Link style={{ padding: 0 }} onClick={handleNavigateOrder}>
            {useSortText(data?.order.code, 6, 6)}
          </Link>
        </Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Khách hàng</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable={{ text: data?.customer.fullName }}>
          <Link style={{ padding: 0 }} onClick={handleNavigateCustomer}>
            {data.customer.fullName}
          </Link>
        </Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Số tiền hoàn</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>
          {formatMoney(data?.amount || 0)} {data?.currency}
        </Text>
      </Col>
      <Divider className='m-0' />
      <MetaDataModal />
      <Col span={12}>
        <Text>Ghi chú / Lý do</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{data?.reason}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Trạng thái</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <StatusRefund width={150} useColor upperCase status={data?.transferStatus} variant='tag2'></StatusRefund>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Thời gian cập nhật</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data?.updatedAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />

      <Col span={12}>
        <Text>Người thực hiện hoàn tiền</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Tooltip title={data?.refunder.code}>
          <Text>{data?.refunder.email}</Text>
        </Tooltip>
      </Col>
      <Divider className='m-0' />
    </Row>
  )
}

export default RootDetailRefund
