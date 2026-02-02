import { AuthMethod, StatusCustomer, StatusPurchase } from '@/components'
import { DEFAULT_PAGE_SIZE, DEFAULT_PAGE_SIZE_OPTIONS, FORMAT_DATE, KEY_MODAL, ROUTES } from '@/constants'
import { BreakPointContext } from '@/context'
import { useCustomer, useModal } from '@/hooks'
import type { CustomerItem } from '@/types'
import { useSortText } from '@/utils'
import { useQuery } from '@tanstack/react-query'
import { Button, Flex, Table, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import dayjs from 'dayjs'
import { use } from 'react'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi'
import { GoHistory } from 'react-icons/go'
import { useNavigate } from 'react-router-dom'

const { Text } = Typography
const CustomerTable = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  // -------------------------- QUERIES -----------------------
  const { todoQuery, handleChangeParamsListCustomer, queryListCustomerParams } = useCustomer()
  const queryData = useQuery(todoQuery.listCustomer())
  const data = queryData.data?.data.items || []
  const loading = queryData.isLoading
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  const handleDetail = (record: CustomerItem) => {
    handleOpenModal({
      type: KEY_MODAL.DETAIL_CUSTOMER,
      title: 'Chi tiết khách hàng',
      open: true,
      propsModal: {
        width: 600
      },
      data: record
    })
  }

  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListCustomer({
      ...queryListCustomerParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  // -------------------------- RENDER ------------------------

  const columns: TableColumnsType<CustomerItem> = [
    {
      title: 'STT',
      key: 'index',
      width: 80,
      align: 'center',
      render: (_, __, index) => <Text>{index + 1}</Text>
    },
    {
      title: 'Mã khách hàng',
      dataIndex: 'code',
      key: 'code',
      width: 200,
      align: 'left',
      render: (text) => <Text copyable={{ text }}>{useSortText(text, 6, 6)}</Text>
    },
    {
      title: 'Họ và tên',
      dataIndex: 'fullName',
      key: 'fullName',
      width: 150,
      align: 'left',
      render: (value) => <Text>{value}</Text>
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 250,
      align: 'left',
      render: (value) => <Text copyable>{value}</Text>
    },

    {
      title: 'Phương thức đăng ký',
      dataIndex: 'authMethod',
      key: 'authMethod',
      width: 180,
      align: 'center',
      render: (text) => <AuthMethod variant='tag' status={text} useColor={false} upperCase />
    },
    {
      title: 'Ngày đăng ký',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 200,
      align: 'center',
      render: (text) => <Text>{dayjs(text).format(FORMAT_DATE)}</Text>
    },

    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 180,
      align: 'center' as const,
      fixed: !isMobile ? 'right' : false,
      render: (text) => <StatusCustomer useColor upperCase status={text} variant='text'></StatusCustomer>
    },
    {
      title: 'Trạng thái mua hàng',
      dataIndex: 'statusPurchase',
      key: 'statusPurchase',
      width: 180,
      align: 'center' as const,
      fixed: !isMobile ? 'right' : false,
      render: (text) => <StatusPurchase useColor upperCase status={text} variant='text'></StatusPurchase>
    },
    {
      title: 'Hành động',
      key: 'action',
      align: 'center' as const,
      fixed: 'right',
      width: 100,
      render: (_, record: CustomerItem) => {
        return (
          <Flex gap={10} align='center' justify='center'>
            <Tooltip placement='top' title={t('common.tooltip.detail')}>
              <Button onClick={() => handleDetail(record)} type='text' icon={<BiDetail size={22} />} />
            </Tooltip>
            <Tooltip placement='top' title={'Lịch sử mua hàng'}>
              <Button
                onClick={() => navigate(`${ROUTES.PRIVATE.ADMIN.ROOT_ADMIN}?email=${record.email}`)}
                type='text'
                icon={<GoHistory size={22} />}
              />
            </Tooltip>
          </Flex>
        )
      }
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Table
      loading={loading}
      pagination={{
        pageSize: queryListCustomerParams.data.pageSize || DEFAULT_PAGE_SIZE,
        showSizeChanger: true,
        pageSizeOptions: DEFAULT_PAGE_SIZE_OPTIONS,
        showTotal: (total) => `${t('common.paginate.total')} ${total} khách hàng`,
        total: queryData.data?.data.pagination.total || 0,
        current: queryListCustomerParams.data.page || 1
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

export default CustomerTable
