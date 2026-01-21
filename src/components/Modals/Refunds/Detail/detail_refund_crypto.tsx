//node_modules
//components
//hooks
import { useModal } from '@/hooks'
import { useChainName, useHashLink } from '@/utils'
import { Col, Divider, Tooltip, Typography } from 'antd'
//utils
//contexts
//constants

//styles
const { Text, Link } = Typography
const DetailRefundCrypto = () => {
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
        <Text>Mạng</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Text>{useChainName(data?.order.chainId)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={12}>
        <Text>Tx hash</Text>
      </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <Tooltip title={data?.order.txHash}>
          <Link
            target='_blank'
            copyable={{ text: data?.txHash }}
            ellipsis
            href={useHashLink(data.order.chainId, data?.order.txHash)}
          >
            {data?.order.txHash}
          </Link>
        </Tooltip>
      </Col>
      <Divider className='m-0' />
    </>
  )
}

export default DetailRefundCrypto
