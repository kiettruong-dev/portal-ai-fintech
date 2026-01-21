//node_modules
import { Col, Row } from 'antd'
import { useEffect } from 'react'
//components
import StatisticalContentFilter from './components/statistical_content_filter'
import StatisticalContentModule from './components/statistical_content_module'
import StatisticalContentTable from './components/statistical_content_table'
//hooks
import { useStatistical } from '@/hooks'
//utils
//contexts
//constants
import { DOMAIN, GateWay, PaymentMethod } from '@/constants'
//styles

interface PropStatisticalContent {
  domain: '.com.vn' | '.store'
}
const StatisticalContent = ({ domain }: PropStatisticalContent) => {
  // -------------------------- VAR ---------------------------

  const mapMethod: Record<string, string[]> = {
    [DOMAIN.COM]: [PaymentMethod.VISA, PaymentMethod.ATM, PaymentMethod.QR],
    [DOMAIN.STORE]: [PaymentMethod.USDT, PaymentMethod.USDC, PaymentMethod.BNB, PaymentMethod.PAYPAL_CHECKOUT]
  }
  const mapGateway: Record<string, string | string[]> = {
    [DOMAIN.COM]: GateWay.GPAY.toUpperCase(),
    [DOMAIN.STORE]: [GateWay.CRYPTO.toUpperCase(), GateWay.PAYPAL.toUpperCase()]
  }

  // -------------------------- STATE -------------------------

  // -------------------------- HOOKS -------------------------
  const { queryStatisticalRevenueParams, handleChangeParamsStatisticalRevenue } = useStatistical(
    mapGateway[domain],
    mapMethod[domain]
  )

  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------

  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsStatisticalRevenue({
      ...queryStatisticalRevenueParams.data,
      paymentGateway: mapGateway[domain],
      method: mapMethod[domain]
    })
  }, [domain])
  // -------------------------- RENDER ------------------------

  // -------------------------- MAIN --------------------------
  return (
    <Row gutter={[24, 24]}>
      <Col span={24}>
        <StatisticalContentFilter gateways={mapGateway[domain]} methods={mapMethod[domain]} />
      </Col>
      <StatisticalContentModule domain={domain} />
      <Col span={24}>
        <StatisticalContentTable />
      </Col>
    </Row>
  )
}

export default StatisticalContent
