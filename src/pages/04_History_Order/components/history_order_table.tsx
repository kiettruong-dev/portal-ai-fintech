//node_modules
import { useQuery } from '@tanstack/react-query'
import { Table, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi'
//components
//hooks
import { useOrder } from '@/hooks'
//utils
import { formatMoney, useSortText } from '@/utils'
//contexts
//constants
import { DEFAULT_PAGE_SIZE, FORMAT_DATE } from '@/constants'

import type { Order } from '@/types'
import { StatusOrder } from '@/components'
import { Link } from 'react-router-dom'
import { use } from 'react'
import { BreakPointContext } from '@/context'

//styles
const { Text } = Typography
const HistoryOrderTable = () => {
  // -------------------------- VAR ---------------------------

  const { isMobile } = use(BreakPointContext)
  const { t } = useTranslation()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery, handleChangeParamsListOrder, queryListOrderParams } = useOrder()
  const queryData = useQuery(todoQuery.listOrder())
  const data = queryData.data?.data || []
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListOrder({
      ...queryListOrderParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<Order> = [
    {
      title: 'Mã hoá đơn',
      dataIndex: 'requestId',
      key: 'requestId',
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
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      width: 180,
      align: 'center'
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 120,
      align: 'center',
      render: (text, record) => (
        <Text>
          {formatMoney(text, 0, 18)} {record.currency}
        </Text>
      )
    },

    {
      title: 'Cổng thanh toán',
      dataIndex: 'paymentConfig',
      key: 'paymentConfig',
      width: 150,
      align: 'center',
      render: (value) => <Text>{value?.name}</Text>
    },
    {
      title: 'Phương thức thanh toán',
      dataIndex: 'paymentConfig',
      key: 'paymentConfig',
      width: 150,
      align: 'center',
      render: (value) => <Text>{value?.method}</Text>
    },
    {
      title: 'Loại tiền',
      dataIndex: 'paymentConfig',
      key: 'paymentConfig',
      width: 150,
      align: 'center',
      render: (value) => <Text>{value?.currency}</Text>
    },
    {
      title: t('common.status'),
      dataIndex: 'status',
      key: 'status',
      width: 200,
      align: 'center' as const,
      fixed: isMobile ? false : 'right',
      render: (text) => <StatusOrder useColor upperCase status={text} variant='text'></StatusOrder>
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
            <Link to={`/order/${record.id}`}>
              <BiDetail size={22} />
            </Link>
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
        total: queryData.data?.total || 0,
        current: queryListOrderParams.data.page || 1
      }}
      loading={queryData.isLoading}
      rowKey={(record) => record.id}
      onChange={(paginate) => handlePaginate(paginate)}
      className='label-table-center'
      dataSource={data}
      columns={columns}
      scroll={{ x: 'max-content' }}
    ></Table>
  )
}

export default HistoryOrderTable
