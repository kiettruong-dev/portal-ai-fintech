//node_modules
import { Col, Divider, Typography } from 'antd'
//components
//hooks
import { useModal } from '@/hooks'
//utils
import { renderNameBank } from '@/utils'
//contexts
//constants

//styles
const { Text } = Typography
const DetailRefundGPay = () => {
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
    <>
      <Col span={12}>
        <Text>Người nhận</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{data?.fullName}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Số tài khoản thụ hưởng</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.accountNumber}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Ngân hàng thụ hưởng</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{renderNameBank(data?.bankCode)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Mã giao dịch GPAY</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.gpayOrderId}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Mã chuyển khoản</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.transferId}</Text>
      </Col>
      <Divider className='m-0' />
    </>
  )
}

export default DetailRefundGPay
