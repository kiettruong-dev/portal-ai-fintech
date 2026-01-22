//node_modules
import { Col, Flex, Input, Row, Select } from 'antd'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
//components
import { StatusRefund } from '@/components'
//hooks
import { useRefund } from '@/hooks'
//utils
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { ORDER_BY, ORDER_BY_VN, REFUND_SORT_BY, REFUND_SORT_BY_VN, STATUS_REFUND } from '@/constants'
import { IoSearchOutline } from 'react-icons/io5'
//styles
const HistoryRefundFilter = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)
  const [sortBy, setSortBy] = useState(null)
  const [orderBy, setOrderBy] = useState(null)
  const [status, setStatus] = useState(null)
  // -------------------------- HOOKS -------------------------
  const { handleChangeParamsListRefund, queryListRefundParams } = useRefund()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsListRefund({
      ...queryListRefundParams.data,
      search: textDebounce as string,
      sortBy,
      orderBy,
      status
    })
  }, [textDebounce, sortBy, orderBy, status])
  // -------------------------- RENDER ------------------------
  const optionStatus = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(STATUS_REFUND).map((item) => ({
      label: <StatusRefund status={item.toUpperCase()} variant='text' upperCase />,
      value: item.toUpperCase()
    }))
  ]
  const optionSortBy = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(REFUND_SORT_BY).map((item) => ({ label: REFUND_SORT_BY_VN[item], value: item }))
  ]
  const optionOrderBy = [
    { label: t('common.status_all').toUpperCase(), value: null },
    ...Object.values(ORDER_BY).map((item) => ({ label: ORDER_BY_VN[item], value: item.toLowerCase() }))
  ]

  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical align='center'>
      <Row className='w-full' gutter={[16, 16]}>
        <Col xs={24} md={12} lg={10}>
          <Input
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            placeholder='Tìm kiếm (số tài khoản, tên ngân hàng)'
            style={{ width: '100%' }}
            size='middle'
            prefix={<IoSearchOutline size={20} />}
          ></Input>
        </Col>

        <Col xs={24} md={12} lg={6}>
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
        <Col xs={12} md={12} lg={4}>
          <Select
            onChange={(value) => setSortBy(value)}
            options={optionSortBy}
            size='large'
            placeholder='Sắp xếp theo:'
            style={{ width: '100%' }}
          ></Select>
        </Col>
        <Col xs={12} md={12} lg={4}>
          <Select
            onChange={(value) => setOrderBy(value)}
            options={optionOrderBy}
            size='large'
            placeholder='Thứ tự:'
            style={{ width: '100%' }}
          ></Select>
        </Col>
      </Row>
    </Flex>
  )
}

export default HistoryRefundFilter
