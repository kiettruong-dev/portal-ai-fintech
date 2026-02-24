//node_modules
import { Col, Flex, Input, Row, Select } from 'antd'
import { useEffect, useState } from 'react'
//components
//hooks
//utils
import useDebounce from '@/utils/useDebounce'
import { useCustomer } from '@/hooks'
import { IoSearchOutline } from 'react-icons/io5'
import {
  AUTH_METHOD,
  AUTH_METHOD_VN,
  STATUS_CUSTOMER,
  STATUS_PURCHASE,
  STATUS_VNAME_CUSTOMER,
  STATUS_VNAME_PURCHASE
} from '@/constants'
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
      search: textDebounce as string,
      page: 1
    })
  }, [textDebounce])
  // -------------------------- RENDER ------------------------
  const optionCustomerStatus = Object.keys(STATUS_CUSTOMER).map((key) => ({
    label: STATUS_VNAME_CUSTOMER[key as keyof typeof STATUS_CUSTOMER],
    value: key
  }))
  const optionPurchaseStatus = Object.keys(STATUS_PURCHASE).map((key) => ({
    label: STATUS_VNAME_PURCHASE[key as keyof typeof STATUS_PURCHASE],
    value: key
  }))
  const optionAuthMethod = Object.keys(AUTH_METHOD).map((key) => ({
    label: AUTH_METHOD_VN[key as keyof typeof AUTH_METHOD],
    value: key
  }))

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={24} lg={12} xxl={12}>
          <Input
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            placeholder='Tìm kiếm email khách hàng'
            style={{ width: '100%' }}
            size='middle'
            prefix={<IoSearchOutline size={20} />}
          ></Input>
        </Col>
        <Col xs={24} md={24} lg={12} xxl={4}>
          <Select
            placeholder='Trạng thái khách hàng'
            size='large'
            style={{ width: '100%' }}
            options={optionCustomerStatus}
            value={queryListCustomerParams.data.status || undefined}
            onChange={(value) => handleChangeParamsListCustomer({ status: value, page: 1 })}
            allowClear
          ></Select>
        </Col>
        <Col xs={24} md={24} lg={12} xxl={4}>
          <Select
            placeholder='Trạng thái mua hàng'
            size='large'
            style={{ width: '100%' }}
            options={optionPurchaseStatus}
            value={queryListCustomerParams.data.statusPurchase || undefined}
            onChange={(value) => handleChangeParamsListCustomer({ statusPurchase: value, page: 1 })}
            allowClear
          ></Select>
        </Col>
        <Col xs={24} md={24} lg={12} xxl={4}>
          <Select
            placeholder='Phương thức đăng ký'
            size='large'
            style={{ width: '100%' }}
            options={optionAuthMethod}
            value={queryListCustomerParams.data.method || undefined}
            onChange={(value) => handleChangeParamsListCustomer({ method: value, page: 1 })}
            allowClear
          ></Select>
        </Col>
      </Row>
    </Flex>
  )
}

export default CustomerFilter
