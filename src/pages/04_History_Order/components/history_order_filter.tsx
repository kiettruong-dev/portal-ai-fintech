//node_modules
import { Col, DatePicker, Flex, Input, Row, Select } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
//components
import { StatusOrder } from '@/components'
//hooks
import { useOrder } from '@/hooks'
//utils
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { currencies, STATUS_ORDER, PaymentMethod, GateWay } from '@/constants'
import { useSearchParams } from 'react-router-dom'
import { IoSearchOutline } from 'react-icons/io5'

//styles
const { RangePicker } = DatePicker
const HistoryOrderFilter = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const email = searchParams.get('email')
  const disabledDate = (current: dayjs.Dayjs | null) => {
    return current ? current >= dayjs().add(1, 'day').startOf('day') : false
  }
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)
  const [method, setMethod] = useState(null)
  const [gateway, setGateway] = useState(null)
  const [currency, setCurrency] = useState(null)
  const [status, setStatus] = useState(null)
  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListOrder, queryListOrderParams } = useOrder()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onRangeChange = (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => {
    if (dates) {
      handleChangeParamsListOrder({
        ...queryListOrderParams.data,
        from: dates[0]?.startOf('date').format('YYYY-MM-DD') || null,
        to: dates[1]?.endOf('date').format('YYYY-MM-DD') || null
      })
    } else {
      handleChangeParamsListOrder({
        ...queryListOrderParams.data,
        from: null,
        to: null
      })
    }
  }
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearch(value)

    const newParams = new URLSearchParams(searchParams)
    newParams.delete('email')
    setSearchParams(newParams)
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    if (email) {
      setSearch(email)
    }
  }, [email])

  useEffect(() => {
    handleChangeParamsListOrder({
      ...queryListOrderParams.data,
      search: textDebounce as string,
      method,
      currency,
      status,
      paymentGateway: gateway,
      page: 1
    })
  }, [textDebounce, method, currency, status, gateway])
  // -------------------------- RENDER ------------------------
  const optionStatus = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(STATUS_ORDER).map((item) => ({
      label: <StatusOrder status={item.toUpperCase()} variant='text' upperCase />,
      value: item
    }))
  ]

  const optionCurrency = currencies.map((item) => {
    return {
      label: item.currency,
      value: item.currency
    }
  })

  const optionMethod = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(PaymentMethod).map((item) => {
      return {
        label: item.toUpperCase(),
        value: item
      }
    })
  ]
  const optionGateway = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(GateWay).map((item) => {
      return {
        label: item.toUpperCase(),
        value: item.toUpperCase()
      }
    })
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={24} lg={12}>
          <Input
            onChange={handleInputChange}
            allowClear
            placeholder='Tìm kiếm (mã hóa đơn, số điện thoại, email)'
            style={{ width: '100%' }}
            value={search as string}
            size='middle'
            prefix={<IoSearchOutline size={20} />}
          ></Input>
        </Col>
        <Col xs={24} md={12} lg={12}>
          <RangePicker
            style={{ width: '100%' }}
            size='large'
            disabledDate={disabledDate}
            format='DD/MM/YYYY'
            onChange={onRangeChange}
            placeholder={['Từ ngày', 'Đến ngày']}
          ></RangePicker>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Select
            onChange={(value) => setMethod(value)}
            options={optionMethod}
            mode='multiple'
            size='large'
            placeholder={'Phương thức thanh toán'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Select
            onChange={(value) => setGateway(value)}
            options={optionGateway}
            mode='multiple'
            size='large'
            placeholder={'Cổng thanh toán'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Select
            options={[{ label: t('common.status_all').toUpperCase(), value: null }, ...optionCurrency]}
            size='large'
            placeholder='Loại tiền'
            style={{ width: '100%' }}
            onChange={(value) => setCurrency(value)}
            allowClear
            showSearch
            mode='multiple'
          ></Select>
        </Col>

        <Col xs={24} md={12} lg={6}>
          <Select
            onChange={(value) => setStatus(value)}
            options={optionStatus}
            size='large'
            placeholder={'Trạng thái'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
      </Row>
    </Flex>
  )
}

export default HistoryOrderFilter
