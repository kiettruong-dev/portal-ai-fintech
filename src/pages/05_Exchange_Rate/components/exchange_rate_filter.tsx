//node_modules
import { Col, Flex, Row, Select } from 'antd'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
//components
import { StatusCommon } from '@/components'
//hooks
import { useExchangeRateConfig } from '@/hooks'
//utils
//contexts
//constants
import { currencies, /* ORDER_BY, ORDER_BY_VN, SORT_BY, SORT_BY_VN, */ STATUS_COMMON } from '@/constants'
//styles
const ExchangeRateFilter = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  // -------------------------- STATE -------------------------
  const [baseCurrency, setBaseCurrency] = useState(null)
  const [targetCurrency, setTargetCurrency] = useState(null)
  // const [sortBy, setSortBy] = useState(null)
  // const [orderBy, setOrderBy] = useState(null)
  const [status, setStatus] = useState(null)
  // -------------------------- HOOKS -------------------------
  const { queryListExchangeRateConfigParams, handleChangeParamsListExchangeRateConfig } = useExchangeRateConfig()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsListExchangeRateConfig({
      ...queryListExchangeRateConfigParams.data,
      baseCurrency,
      targetCurrency,
      // sortBy,
      // orderBy,
      status
    })
  }, [baseCurrency, targetCurrency, /*sortBy, orderBy,*/ status])
  // -------------------------- RENDER ------------------------
  const optionCurrency = currencies
    .filter((item) => item.type !== 'crypto')
    .map((item) => {
      return {
        label: item.currency,
        value: item.currency
      }
    })
  const optionStatus = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(STATUS_COMMON).map((item) => ({
      label: <StatusCommon status={item.toUpperCase()} variant='text' upperCase />,
      value: item.toUpperCase()
    }))
  ]
  // const optionSortBy = [
  //   { label: t('common.status_all').toUpperCase(), value: null },
  //   ...Object.values(SORT_BY).map((item) => ({ label: SORT_BY_VN[item], value: item }))
  // ]
  // const optionOrderBy = [
  //   { label: t('common.status_all').toUpperCase(), value: null },
  //   ...Object.values(ORDER_BY).map((item) => ({ label: ORDER_BY_VN[item], value: item }))
  // ]

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={12} lg={6}>
          <Select
            options={[{ label: t('common.status_all').toUpperCase(), value: null }, ...optionCurrency]}
            size='large'
            placeholder='Loại tiền gốc'
            style={{ width: '100%' }}
            onChange={(value) => setBaseCurrency(value)}
            allowClear
            showSearch
          ></Select>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Select
            options={[{ label: t('common.status_all').toUpperCase(), value: null }, ...optionCurrency]}
            size='large'
            placeholder='Loại tiền quy đổi'
            style={{ width: '100%' }}
            onChange={(value) => setTargetCurrency(value)}
            allowClear
            showSearch
          ></Select>
        </Col>

        <Col xs={24} md={24} lg={12}>
          <Select
            onChange={(value) => setStatus(value)}
            options={optionStatus}
            size='large'
            placeholder={'Trạng thái'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
        {/* <Col xs={24} md={8} lg={4}>
          <Select
            onChange={(value) => setSortBy(value)}
            options={optionSortBy}
            size='large'
            placeholder='Sắp xếp theo:'
            style={{ width: '100%' }}
          ></Select>
        </Col>
        <Col xs={24} md={8} lg={4}>
          <Select
            onChange={(value) => setOrderBy(value)}
            options={optionOrderBy}
            size='large'
            placeholder='Thứ tự:'
            style={{ width: '100%' }}
          ></Select>
        </Col> */}
      </Row>
    </Flex>
  )
}

export default ExchangeRateFilter
