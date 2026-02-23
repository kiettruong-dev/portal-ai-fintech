//node_modules
//components
//hooks
//utils
//contexts
//constants

import { useModal } from '@/hooks'
import Divider from 'antd/es/divider'
import Col from 'antd/es/grid/col'
import Text from 'antd/es/typography/Text'

//styles
const DetailRefundPayPal = () => {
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
        <Text>Mã giao dịch</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text copyable>{data?.providerTransactionId}</Text>
      </Col>
      <Divider className='m-0' />
    </>
  )
}

export default DetailRefundPayPal
