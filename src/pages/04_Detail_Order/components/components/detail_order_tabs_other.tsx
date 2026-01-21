//node_modules
import { Col, Divider, Row, Tooltip, Typography } from 'antd'
import dayjs from 'dayjs'
import { use } from 'react'
//components
//hooks
//utils
//contexts
import { DataOrderContext } from '@/context'
//constants
import { FORMAT_DATE } from '@/constants'
import { useChainName, useHashLink } from '@/utils'
//styles
const { Text, Link } = Typography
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
    <Row>
      <Col span={16}>
        <Text>Cổng thanh toán</Text>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Text>{data?.paymentConfig.name}</Text>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      <Col span={16}>
        <Text>Phương thức thanh toán</Text>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Text>{data?.paymentConfig.method}</Text>
      </Col>
      <Divider style={{ margin: '8px 0' }} />
      <Col span={16}>
        <Text>Loại tiền</Text>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Text>{data?.paymentConfig.currency}</Text>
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
      {data?.chainId && (
        <>
          <Col span={16}>
            <Text>Mạng</Text>
          </Col>
          <Col span={8} style={{ textAlign: 'right' }}>
            <Text>{useChainName(data?.chainId)}</Text>
          </Col>
        </>
      )}
      {data?.txHash && (
        <>
          <Divider style={{ margin: '8px 0' }} />
          <Col span={16}>
            <Text>Tx Hash</Text>
          </Col>
          <Col span={8} style={{ textAlign: 'right' }}>
            <Tooltip title={data?.txHash}>
              <Link
                target='_blank'
                copyable={{ text: data?.txHash }}
                ellipsis
                href={useHashLink(data.chainId, data?.txHash)}
              >
                {data?.txHash}
              </Link>
            </Tooltip>
          </Col>
        </>
      )}
    </Row>
  )
}
export default DetailOrderTabsOther
