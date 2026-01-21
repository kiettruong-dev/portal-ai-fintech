//node_modules
import { Col, Flex, Input, Row, Select } from 'antd'
import { useEffect, useState } from 'react'
//components
import StatusTicket from '@/components/Status/status_ticket'
//hooks
import { useTicket } from '@/hooks'
//utils
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { STATUS_TICKET, TYPE_TICKET, TYPE_TICKET_VN } from '@/constants'
//styles
const TicketsFilter = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)
  const [type, setType] = useState(null)
  const [status, setStatus] = useState(null)
  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListTicket, queryListTicketParams } = useTicket()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsListTicket({
      ...queryListTicketParams.data,
      search: textDebounce as string,
      type,
      status
    })
  }, [textDebounce, type, status])
  // -------------------------- RENDER ------------------------
  const optionStatus = Object.values(STATUS_TICKET).map((item) => ({
    label: <StatusTicket status={item} variant='text' upperCase />,
    value: item
  }))
  const optionType = Object.values(TYPE_TICKET).map((item) => ({
    label: TYPE_TICKET_VN[item].toUpperCase(),
    value: item
  }))
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Input.Search
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            placeholder='Tìm kiếm (mã ticket, email, tên khách hàng)'
            style={{ width: '100%' }}
            size='large'
          ></Input.Search>
        </Col>

        <Col xs={24} lg={6}>
          <Select
            mode='multiple'
            allowClear
            onChange={(value) => setStatus(value)}
            options={optionStatus}
            size='large'
            placeholder={'Trạng thái'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
        <Col xs={24} lg={6}>
          <Select
            mode='multiple'
            allowClear
            onChange={(value) => setType(value)}
            options={optionType}
            size='large'
            placeholder={'Loại ticket'}
            style={{ width: '100%' }}
          ></Select>
        </Col>
      </Row>
    </Flex>
  )
}

export default TicketsFilter
