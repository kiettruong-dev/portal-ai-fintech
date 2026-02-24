//node_modules
import { Col, Flex, Input, Row, Select } from 'antd'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
//components
import { StatusCommon } from '@/components'
//hooks
import { usePaymentConfig } from '@/hooks'
//utils
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { currencies, STATUS_COMMON } from '@/constants'
// import { PaymentMethod } from '@/constants/payment_config'
import { IoSearchOutline } from 'react-icons/io5'

//styles
const PaymentConfigFilter = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // const [method, setMethod] = useState(null)
  const [currency, setCurrency] = useState(null)
  const [status, setStatus] = useState(null)
  const [statusFee, setStatusFee] = useState(null)
  const [search, setSearch] = useState<string | null>(null)
  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListPaymentConfig, queryListPaymentConfigParams } = usePaymentConfig()
  const { t } = useTranslation()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const textDebounce = useDebounce(search, 300)
  // -------------------------- EFFECTS -----------------------
  useEffect(
    () =>
      handleChangeParamsListPaymentConfig({
        ...queryListPaymentConfigParams.data,
        // method,
        currency,
        status,
        statusFee,
        name: textDebounce as string
      }),
    [/* method, */ currency, status, statusFee, textDebounce]
  )
  // -------------------------- RENDER ------------------------
  const optionStatus = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(STATUS_COMMON).map((item) => ({
      label: <StatusCommon status={item.toUpperCase()} variant='text' upperCase />,
      value: item
    }))
  ]

  const optionCurrency = currencies.map((item) => {
    return {
      label: item.currency,
      value: item.currency
    }
  })

  // const optionMethod = [
  //   { label: t('common.status_all').toUpperCase(), value: null },
  //   ...Object.values(PaymentMethod).map((item) => {
  //     return {
  //       label: item.toUpperCase(),
  //       value: item
  //     }
  //   })
  // ]

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={12} lg={8}>
          <Input
            prefix={<IoSearchOutline size={20} />}
            placeholder='Tìm kiếm cổng thanh toán'
            size='middle'
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        {/* <Col xs={24} md={12} lg={4}>
          <Select
            onChange={(value) => setMethod(value)}
            options={optionMethod}
            size='large'
            placeholder={'Phương thức thanh toán'}
            style={{ width: '100%' }}
          ></Select>
        </Col> */}
        <Col xs={24} md={8} lg={4}>
          <Select
            options={[{ label: t('common.status_all').toUpperCase(), value: null }, ...optionCurrency]}
            size='large'
            placeholder='Loại tiền'
            style={{ width: '100%' }}
            onChange={(value) => setCurrency(value)}
            allowClear
            showSearch
          ></Select>
        </Col>

        <Col xs={24} md={8} lg={6}>
          <Select
            onChange={(value) => setStatus(value)}
            options={optionStatus}
            size='large'
            placeholder={'Trạng thái'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
        <Col xs={24} md={8} lg={6}>
          <Select
            onChange={(value) => setStatusFee(value)}
            options={optionStatus}
            size='large'
            placeholder={'Trạng thái thu phí'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
      </Row>
    </Flex>
  )
}

export default PaymentConfigFilter
