//node_modules
import StatusOrder from '@/components/Status/status_order'
import { useQuery } from '@tanstack/react-query'
import { Button, Col, Flex, Row, Select, Table, Tag, Tooltip, type PaginationProps, type TableColumnsType } from 'antd'
import Text from 'antd/es/typography/Text'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import Input from 'antd/es/input/Input'
import { IoIosSearch } from 'react-icons/io'
//components
//hooks
import { useCustomer } from '@/hooks'
//utils
import { renderNumericalItem, useSortText } from '@/utils'
import useDebounce from '@/utils/useDebounce'
//contexts
//constants
import { STATUS_ORDER_VNAME } from '@/constants'
import { DEFAULT_PAGE_SIZE, DEFAULT_PAGE_SIZE_OPTIONS, FORMAT_DATE } from '@/constants/common'
import { BiDetail } from 'react-icons/bi'

//styles
const CustomerDetailOrders = ({ customerId }: { customerId: string }) => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  const [search, setSearch] = useState<string | null>(null)
  const textDebounce = useDebounce(search, 500)
  // -------------------------- HOOKS -------------------------
  const { todoQuery, queryListOrderByCustomerParams, handleChangeParamsListOrderByCustomer } = useCustomer()
  const queryData = useQuery(todoQuery.listOrderByCustomer(customerId))
  const orders = queryData.data?.data.items || []
  const data = queryListOrderByCustomerParams.data
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleDetail = (record: any) => {
    window.open(`/admin/orders/${record.id}`, '_blank')
  }
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListOrderByCustomer({
      ...queryListOrderByCustomerParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    handleChangeParamsListOrderByCustomer({
      search: textDebounce as string,
      page: 1
    })
  }, [textDebounce])
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<any> = [
    {
      title: 'STT',
      width: 80,
      align: 'center',
      render: (_value, _record, index) => (
        <Text>{renderNumericalItem(index, Number(data?.page), Number(data?.pageSize))}</Text>
      )
    },
    {
      title: 'Mã đơn hàng',
      dataIndex: 'code',
      key: 'code',
      width: 200,
      align: 'left',
      render: (value) => <Text copyable={{ text: value }}>{useSortText(value, 6, 6)}</Text>
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      align: 'left',
      render: (value) => <Text>{dayjs(value).format(FORMAT_DATE)}</Text>
    },
    {
      title: 'Phương thức',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      width: 200,
      align: 'center',
      render: (value) => (
        <Tag color='blue' bordered={false} style={{ fontSize: 16, padding: '2px 6px', margin: 0 }}>
          {value.name}
        </Tag>
      )
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 180,
      align: 'center',
      render: (value) => <StatusOrder variant='tag2' status={value} />
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 150,
      align: 'right',
      render: (value, record) => (
        <Text>
          {value} {record.currency}
        </Text>
      )
    },
    {
      title: 'Phí',
      dataIndex: 'feeAmount',
      key: 'feeAmount',
      width: 150,
      align: 'right',
      render: (value, record) => (
        <Text>
          {value} {record.currency}
        </Text>
      )
    },
    {
      title: 'Hành động',
      width: 150,
      align: 'center',
      fixed: 'right',
      render: (_, record) => {
        return (
          <Flex gap={10} align='center' justify='center'>
            <Tooltip placement='top' title={'Xem chi tiết đơn hàng'}>
              <Button onClick={() => handleDetail(record)} type='text' icon={<BiDetail size={22} />} />
            </Tooltip>
            {/* <Tooltip placement='top' title={'Lịch sử mua hàng'}>
              <Button
                onClick={() => navigate(`${ROUTES.PRIVATE.ADMIN.ROOT_ADMIN}?email=${record.email}`)}
                type='text'
                icon={<GoHistory size={22} />}
              />
            </Tooltip> */}
          </Flex>
        )
      }
    }
  ]
  const optionStatus = Object.keys(STATUS_ORDER_VNAME).map((key) => ({
    label: STATUS_ORDER_VNAME[key],
    value: key
  }))
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={16}>
      <Row gutter={[16, 16]} justify={'end'}>
        <Col span={8}>
          <Input
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            suffix={<IoIosSearch size={24} />}
            placeholder='Tìm kiếm theo mã đơn hàng'
          />
        </Col>
        <Col span={6}>
          <Select
            allowClear
            style={{ width: '100%' }}
            size='large'
            placeholder='Chọn trạng thái đơn hàng'
            options={optionStatus}
            onChange={(value) =>
              handleChangeParamsListOrderByCustomer({ ...queryListOrderByCustomerParams.data, status: value })
            }
          />
        </Col>
      </Row>
      <Table
        loading={queryData.isLoading}
        rowKey={(record) => record.id}
        className='label-table-center'
        dataSource={orders}
        columns={columns}
        scroll={{ x: 'max-content' }}
        pagination={{
          pageSize: queryListOrderByCustomerParams.data.pageSize || DEFAULT_PAGE_SIZE,
          showSizeChanger: true,
          pageSizeOptions: DEFAULT_PAGE_SIZE_OPTIONS,
          showTotal: (total) => `tổng ${total} đơn hàng`,
          total: queryData.data?.data.pagination.total || 0,
          current: queryListOrderByCustomerParams.data.page || 1
        }}
        onChange={(paginate) => handlePaginate(paginate)}
      />
    </Flex>
  )
}

export default CustomerDetailOrders
