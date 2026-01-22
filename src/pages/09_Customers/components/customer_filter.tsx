//node_modules
import { Col, Flex, Input, Row } from 'antd'
import { useEffect, useState } from 'react'
//components
//hooks
//utils
import useDebounce from '@/utils/useDebounce'
import { useCustomer } from '@/hooks'
import { IoSearchOutline } from 'react-icons/io5'
//contexts
//constants
//styles
const CustomerFilter = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)

  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListCustomer, queryListCustomerParams } = useCustomer()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsListCustomer({
      ...queryListCustomerParams.data,
      search: textDebounce as string,
      page: 1
    })
  }, [textDebounce])
  // -------------------------- RENDER ------------------------

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={24} lg={24}>
          <Input
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            placeholder='Tìm kiếm email khách hàng'
            style={{ width: '100%' }}
            size='middle'
            prefix={<IoSearchOutline size={20} />}
          ></Input>
        </Col>
      </Row>
    </Flex>
  )
}

export default CustomerFilter
