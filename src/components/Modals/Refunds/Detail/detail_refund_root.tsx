//node_modules
import { useMemo } from 'react'
//components
//actions
import { useModal } from '@/hooks'
//selector
//function
//constants
import { useNavigate } from 'react-router-dom'
import { Button, Col, Divider, Row, Tooltip, Typography } from 'antd'
import dayjs from 'dayjs'
import { FORMAT_DATE, REFUND_METHOD } from '@/constants'
import { formatMoney, useSortText } from '@/utils'
import { StatusRefund } from '../../../Status'
import DetailRefundGPay from './detail_refund_gpay'
import DetailRefundPayPal from './detail_refund_paypal'
import DetailRefundCrypto from './detail_refund_crypto'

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
    navigate(`/order/${data?.orderId}`)
    handleCloseModal()
  }
  const checkModal = (method: string) => {
    switch (method) {
      case REFUND_METHOD.GPAY_WALLET_TO_BANK:
        return DetailRefundGPay
      case REFUND_METHOD.PAYPAL_REFUND:
        return DetailRefundPayPal
      case REFUND_METHOD.CRYPTO_REFUND:
        return DetailRefundCrypto
      default:
        return null
    }
  }
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------
  const WrapperModal = useMemo(() => checkModal(refundMethod), [refundMethod])
  if (!WrapperModal) return null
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
        <Text>Mã đơn mua ESim</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable={{ text: data?.order.requestId }}>
          <Button style={{ padding: 0 }} type='link' onClick={handleNavigateOrder}>
            {useSortText(data?.order.requestId, 6, 6)}
          </Button>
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
      <WrapperModal />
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
        <StatusRefund useColor upperCase status={data?.transferStatus} variant='tag'></StatusRefund>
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
        <Tooltip title={data?.User.email}>
          <Text>{data?.User.fullName}</Text>
        </Tooltip>
      </Col>
      <Divider className='m-0' />
    </Row>
  )
}

export default RootDetailRefund
