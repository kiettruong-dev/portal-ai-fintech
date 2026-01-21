//node_modules
import { useQuery } from '@tanstack/react-query'
import { Button, Table, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi'
import { use } from 'react'
//components
import { StatusRefund } from '@/components'
//hooks
import { useModal, useRefund } from '@/hooks'
//utils
import { formatMoney, useSortText } from '@/utils'
//contexts
import { BreakPointContext } from '@/context'
//constants
import { DEFAULT_PAGE_SIZE, FORMAT_DATE, KEY_MODAL, REFUND_METHOD_VNAME } from '@/constants'
import type { RefundItem } from '@/types'
//styles
const { Text } = Typography
const HistoryRefundTable = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  const { todoQuery, handleChangeParamsListRefund, queryListRefundParams } = useRefund()
  const queryData = useQuery(todoQuery.listRefund())
  const data = queryData.data?.data
  const loading = queryData.isLoading
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListRefund({
      ...queryListRefundParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  const handleDetail = (record: RefundItem) => {
    handleOpenModal({
      type: KEY_MODAL.DETAIL_REFUND,
      title: 'Chi tiết đơn hoàn',
      open: true,
      propsModal: {
        width: 600
      },
      data: record
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<RefundItem> = [
    {
      title: 'Mã hoá đơn',
      dataIndex: 'id',
      key: 'id',
      width: 200,
      align: 'center',
      render: (text) => <Text copyable={{ text }}>{useSortText(text, 6, 6)}</Text>
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 200,
      align: 'center',
      render: (text) => <Text>{dayjs(text).format(FORMAT_DATE)}</Text>
    },
    {
      title: 'Số tiền hoàn',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      align: 'center',
      render: (text, record) => (
        <Text>
          {formatMoney(text)} {record.currency}
        </Text>
      )
    },
    {
      title: 'Phương thức hoàn',
      dataIndex: 'refundMethod',
      key: 'refundMethod',
      width: 180,
      align: 'center',
      render: (value) => <Text>{REFUND_METHOD_VNAME[value]}</Text>
    },

    {
      title: 'Ghi chú / lý do',
      dataIndex: 'reason',
      key: 'reason',
      width: 150,
      align: 'center',
      render: (value) => <Text>{value}</Text>
    },
    {
      title: t('common.status'),
      dataIndex: 'transferStatus',
      key: 'transferStatus',
      width: 180,
      align: 'center' as const,
      fixed: !isMobile ? 'right' : false,
      render: (text) => <StatusRefund useColor upperCase status={text} variant='text'></StatusRefund>
    },
    {
      title: t('common.action'),
      key: 'action',
      align: 'center' as const,
      fixed: 'right',
      width: 100,
      render: (_, record: RefundItem) => {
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
      loading={loading}
      pagination={{
        pageSize: queryListRefundParams.data.pageSize || DEFAULT_PAGE_SIZE,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total) => `${t('common.paginate.total')} ${total} hóa đơn`,
        total: queryData.data?.total || 0,
        current: queryListRefundParams.data.page || 1
      }}
      rowKey={(record) => record.id}
      onChange={(paginate) => handlePaginate(paginate)}
      className='label-table-center'
      dataSource={data}
      columns={columns}
      scroll={{ x: 'max-content' }}
    ></Table>
  )
}

export default HistoryRefundTable
