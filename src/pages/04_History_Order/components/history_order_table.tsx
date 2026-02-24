//node_modules
import { useQuery } from '@tanstack/react-query'
import { Button, Table, Tag, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi'
//components
//hooks
import { useOrder } from '@/hooks'
//utils
import { formatMoney, renderNumericalItem, useSortText } from '@/utils'
//contexts
//constants
import { DEFAULT_PAGE_SIZE, FORMAT_DATE, ROUTES } from '@/constants'

import type { Order } from '@/types'
import { StatusOrder } from '@/components'
import { use } from 'react'
import { BreakPointContext } from '@/context'
import { useNavigate } from 'react-router-dom'
import Link from 'antd/es/typography/Link'

//styles
const { Text } = Typography
const HistoryOrderTable = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const { isMobile } = use(BreakPointContext)
  const { t } = useTranslation()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery, handleChangeParamsListOrder, queryListOrderParams } = useOrder()
  const queryData = useQuery(todoQuery.listOrder())
  const data = queryData.data?.data.items || []
  const queryListOrderParamsData = queryListOrderParams.data
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListOrder({
      ...queryListOrderParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  const handleDetail = (record: Order) => {
    navigate(ROUTES.PRIVATE.ADMIN.DETAIL_ORDER.replace(':id', record.id.toString()))
  }
  const handleCustomerDetail = (customerId: string) => {
    navigate(`${ROUTES.PRIVATE.ADMIN.DETAIL_CUSTOMER.replace(':id', customerId)}`)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<Order> = [
    {
      title: 'STT',
      width: 80,
      align: 'center',
      render: (_value, _record, index) => (
        <Text>
          {renderNumericalItem(
            index,
            Number(queryListOrderParamsData?.page),
            Number(queryListOrderParamsData?.pageSize)
          )}
        </Text>
      )
    },
    {
      title: 'Mã hoá đơn',
      dataIndex: 'code',
      key: 'code',
      width: 200,
      align: 'center',
      render: (text) => <Text copyable={{ text }}>{useSortText(text, 6, 6)}</Text>
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 200,
      render: (text) => <Text>{dayjs(text).format(FORMAT_DATE)}</Text>
    },
    {
      title: 'Phương thức',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      width: 150,
      align: 'center',
      render: (value) => (
        <Tag color='blue' bordered={false} style={{ fontSize: 16, padding: '2px 6px', margin: 0 }}>
          {value.name}
        </Tag>
      )
    },
    {
      title: 'Khách hàng',
      dataIndex: 'customer',
      key: 'customer',
      width: 180,
      align: 'left',
      render: (value) => <Link onClick={() => handleCustomerDetail(value?.id)}>{value?.fullName}</Link>
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 200,
      align: 'center' as const,
      fixed: isMobile ? false : 'right',
      render: (value) => <StatusOrder variant='tag2' status={value} />
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 180,
      align: 'right',
      render: (value, record) => (
        <Text>
          {formatMoney(value, 0, 2)} {record.currency}
        </Text>
      )
    },
    {
      title: 'Phí',
      dataIndex: 'feeAmount',
      key: 'feeAmount',
      width: 120,
      align: 'right',
      render: (value, record) => (
        <Text>
          {formatMoney(value, 0, 2)} {record.currency}
        </Text>
      )
    },

    {
      title: t('common.action'),
      key: 'action',
      align: 'center' as const,
      fixed: 'right',
      width: 100,
      render: (_, record: Order) => {
        return (
          <Tooltip placement='top' title={t('common.tooltip.detail')}>
            <Button onClick={() => handleDetail(record)} type='text' icon={<BiDetail size={22} />} />
          </Tooltip>
        )
      }
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Table
      pagination={{
        pageSize: queryListOrderParams.data.pageSize || DEFAULT_PAGE_SIZE,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total) => `${t('common.paginate.total')} ${total} hóa đơn`,
        total: queryData.data?.data.pagination.total || 0,
        current: queryListOrderParams.data.page || 1
      }}
      loading={queryData.isLoading}
      rowKey={(record) => record.id}
      onChange={(paginate) => handlePaginate(paginate)}
      className='label-table-center'
      dataSource={data}
      columns={columns}
      scroll={{ x: 'max-content', y: 400 }}
    ></Table>
  )
}

export default HistoryOrderTable
