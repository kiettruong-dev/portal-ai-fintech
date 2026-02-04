//node_modules
import { Col, DatePicker, Flex, Input, Row, Select } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IoSearchOutline } from 'react-icons/io5'
//components
//hooks
import { useOrder } from '@/hooks'
//utils
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { STATUS_ORDER_VNAME } from '@/constants'

//styles
const { RangePicker } = DatePicker
const HistoryOrderFilter = () => {
  // -------------------------- VAR ---------------------------
  const [searchParams, setSearchParams] = useSearchParams()
  const email = searchParams.get('email')
  const disabledDate = (current: dayjs.Dayjs | null) => {
    return current ? current >= dayjs().add(1, 'day').startOf('day') : false
  }
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)

  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListOrder, queryListOrderParams } = useOrder()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onRangeChange = (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => {
    if (dates) {
      handleChangeParamsListOrder({
        ...queryListOrderParams.data,
        from: dates[0]?.startOf('date').format('YYYY-MM-DD') || null,
        to: dates[1]?.endOf('date').format('YYYY-MM-DD') || null,
        page: 1
      })
    } else {
      handleChangeParamsListOrder({
        ...queryListOrderParams.data,
        from: null,
        to: null,
        page: 1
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
      page: 1
    })
  }, [textDebounce])
  // -------------------------- RENDER ------------------------
  const optionStatus = Object.keys(STATUS_ORDER_VNAME).map((key) => ({
    label: STATUS_ORDER_VNAME[key],
    value: key
  }))

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={24} lg={12}>
          <Input
            onChange={handleInputChange}
            allowClear
            placeholder='Tìm kiếm (mã hóa đơn, họ tên, số điện thoại, email)'
            style={{ width: '100%' }}
            value={search as string}
            size='middle'
            prefix={<IoSearchOutline size={20} />}
          ></Input>
        </Col>
        <Col xs={24} md={12} lg={6}>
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
            onChange={(value) => handleChangeParamsListOrder({ ...queryListOrderParams.data, status: value, page: 1 })}
            options={optionStatus}
            size='large'
            placeholder={'Trạng thái'}
            style={{ width: '100%' }}
            allowClear
          ></Select>
        </Col>
      </Row>
    </Flex>
  )
}

export default HistoryOrderFilter
