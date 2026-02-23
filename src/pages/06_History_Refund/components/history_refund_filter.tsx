//node_modules
import { Col, DatePicker, Flex, Input, Row, Select } from 'antd'
import { useEffect, useState } from 'react'
import { IoSearchOutline } from 'react-icons/io5'
//components
import { StatusRefund } from '@/components'
//hooks
import { useRefund } from '@/hooks'
//utils
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { STATUS_REFUND } from '@/constants'
import dayjs from 'dayjs'
//styles
const { RangePicker } = DatePicker
const HistoryRefundFilter = () => {
  // -------------------------- VAR ---------------------------
  const disabledDate = (current: dayjs.Dayjs | null) => {
    return current ? current >= dayjs().add(1, 'day').startOf('day') : false
  }
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)
  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListRefund, queryListRefundParams } = useRefund()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onRangeChange = (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => {
    if (dates) {
      handleChangeParamsListRefund({
        ...queryListRefundParams.data,
        from: dates[0]?.startOf('date').format('YYYY-MM-DD') || null,
        to: dates[1]?.endOf('date').format('YYYY-MM-DD') || null,
        page: 1
      })
    } else {
      handleChangeParamsListRefund({
        ...queryListRefundParams.data,
        from: null,
        to: null,
        page: 1
      })
    }
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsListRefund({
      ...queryListRefundParams.data,
      search: textDebounce as string
    })
  }, [textDebounce])
  // -------------------------- RENDER ------------------------
  const optionStatus = Object.values(STATUS_REFUND).map((item) => ({
    label: <StatusRefund status={item.toUpperCase()} variant='text' upperCase />,
    value: item.toUpperCase()
  }))

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={12} lg={10}>
          <Input
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            placeholder='Tìm kiếm (mã đơn hàng, email, họ tên khách hàng)'
            style={{ width: '100%' }}
            size='middle'
            prefix={<IoSearchOutline size={20} />}
          ></Input>
        </Col>
        <Col xs={24} md={12} lg={8}>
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
            allowClear
            onChange={(value) =>
              handleChangeParamsListRefund({ ...queryListRefundParams.data, status: value, page: 1 })
            }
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

export default HistoryRefundFilter
