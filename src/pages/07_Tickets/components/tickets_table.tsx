//node_modules
import { useQuery } from '@tanstack/react-query'
import { Button, Table, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi'
//components
import StatusTicket from '@/components/Status/status_ticket'
//hooks
import { useModal, useTicket } from '@/hooks'
//utils
import { useSortText } from '@/utils'
//contexts
//constants
import type { Ticket } from '@/types'
import { DEFAULT_PAGE_SIZE, FORMAT_DATE, KEY_MODAL, TYPE_TICKET_VN } from '@/constants'
import { use } from 'react'
import { BreakPointContext } from '@/context'
//styles
const { Text } = Typography
const TicketsTable = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  const { queryListTicketParams, handleChangeParamsListTicket, todoQuery } = useTicket()
  const queryData = useQuery(todoQuery.listTicket())
  const data = queryData.data?.data || []
  const loading = queryData.isLoading
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListTicket({
      ...queryListTicketParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  const handleDetail = (record: Ticket) => {
    handleOpenModal({
      type: KEY_MODAL.DETAIL_TICKET,
      title: 'Chi tiết ticket',
      open: true,
      propsModal: {
        width: 600
      },
      data: record
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<Ticket> = [
    {
      title: 'Mã ticket',
      dataIndex: 'ticketId',
      key: 'ticketId',
      width: 200,
      align: 'center',
      render: (text) => <Text copyable={{ text }}>{useSortText(text, 6, 6)}</Text>
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      align: 'center',
      render: (text) => <Text>{dayjs(text).format(FORMAT_DATE)}</Text>
    },
    {
      title: 'Loại ticket',
      dataIndex: 'ticketType',
      key: 'ticketType',
      width: 150,
      align: 'center',
      render: (text) => <Text>{TYPE_TICKET_VN[text].toUpperCase()}</Text>
    },

    {
      title: 'Tên người gửi',
      dataIndex: 'customerName',
      key: 'customerName',
      width: 180,
      align: 'center',
      render: (value) => <Text>{value}</Text>
    },
    {
      title: 'Email người gửi',
      dataIndex: 'email',
      key: 'email',
      width: 180,
      align: 'center',
      render: (value) => <Text copyable>{value}</Text>
    },

    {
      title: t('common.status'),
      dataIndex: 'status',
      key: 'status',
      width: 180,
      align: 'center' as const,
      fixed: isMobile ? false : 'right',
      render: (text) => <StatusTicket status={text} variant='text' useColor upperCase />
    },
    {
      title: t('common.action'),
      key: 'action',
      align: 'center' as const,
      fixed: 'right',
      width: 100,
      render: (_, record: Ticket) => {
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
        pageSize: queryListTicketParams.data.pageSize || DEFAULT_PAGE_SIZE,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total) => `${t('common.paginate.total')} ${total} ticket`,
        total: queryData.data?.total || 0,
        current: queryListTicketParams.data.page || 1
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

export default TicketsTable
