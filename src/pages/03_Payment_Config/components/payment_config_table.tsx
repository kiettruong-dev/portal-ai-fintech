//node_modules
import { Button, Flex, Popconfirm, Table, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi'
import { useQuery } from '@tanstack/react-query'
//components
import { StatusCommon } from '@/components'
//hooks
import { useModal, usePaymentConfig } from '@/hooks'
//utils
import { formatMoney } from '@/utils'
//contexts
//constants
import { DEFAULT_PAGE_SIZE, KEY_MODAL, STATUS_COMMON } from '@/constants'
import type { PaymentConfigItem } from '@/types'
import { use } from 'react'
import { BreakPointContext } from '@/context'

const { Text } = Typography
//styles
const PaymentConfigTable = () => {
  // -------------------------- VAR ---------------------------
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { t } = useTranslation()
  const { handleOpenModal } = useModal()
  const { todoQuery, handleChangeParamsListPaymentConfig, queryListPaymentConfigParams, mutationUpdate } =
    usePaymentConfig()
  const dataQuery = useQuery(todoQuery.listPaymentConfig())
  const data = dataQuery.data?.data.items || []
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleUpdateStatus = (variant: 'status' | 'statusFee', record: PaymentConfigItem) => {
    const isStatusFee = variant === 'statusFee'
    const key = isStatusFee ? 'isFeeActive' : 'status'
    const currentValue = record[key]?.toUpperCase?.()

    if (!currentValue) return

    const updatedValue = currentValue === STATUS_COMMON.ACTIVE ? STATUS_COMMON.INACTIVE : STATUS_COMMON.ACTIVE

    mutationUpdate.mutate({
      id: record.id,
      payload: {
        [key]: updatedValue
      }
    })
  }
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListPaymentConfig({
      ...queryListPaymentConfigParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  const handleDetail = (record: any) => {
    handleOpenModal({
      type: KEY_MODAL.DETAIL_PAYMENT_CONFIG,
      title: 'Chi tiết cấu hình thanh toán',
      open: true,
      propsModal: {
        width: 700
      },
      data: record
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<PaymentConfigItem> = [
    {
      title: 'Cổng thanh toán',
      dataIndex: 'name',
      width: 150,
      key: 'name',
      align: 'center'
    },
    {
      title: 'Phương thức',
      dataIndex: 'method',
      key: 'method',
      width: 100
    },
    {
      title: 'Loại tiền',
      dataIndex: 'currency',
      key: 'currency',
      width: 100,
      align: 'center'
    },
    {
      title: 'Phí thấp nhất',
      dataIndex: 'minFee',
      key: 'minFee',
      width: 120,
      align: 'center',

      render: (value: string, record) => (
        <Text>
          {formatMoney(value)} {record.currency}
        </Text>
      )
    },
    {
      title: 'Phí cao nhất',
      dataIndex: 'maxFee',
      key: 'maxFee',
      width: 120,
      align: 'center',

      render: (value: string, record) => (
        <Text>
          {formatMoney(value)} {record.currency}
        </Text>
      )
    },
    {
      title: 'Phần trăm phí',
      dataIndex: 'feePercent',
      key: 'feePercent',
      width: 120,
      align: 'center',
      render: (value: string) => <Text>{value}%</Text>
    },
    {
      title: t('common.status'),
      dataIndex: 'status',
      key: 'status',
      width: 150,
      align: 'center' as const,
      fixed: isMobile ? false : 'right',
      render: (value: string, record) => (
        <Popconfirm
          cancelText={t('common.popConfirm.cancelText')}
          okText={t('common.popConfirm.okText')}
          title={`${t('common.popConfirm.title')} ${value.toUpperCase() === STATUS_COMMON.ACTIVE ? t('common.tooltip.status_inactive').toLowerCase() : t('common.tooltip.status_active').toLowerCase()}?`}
          placement='top'
          onConfirm={() => handleUpdateStatus('status', record)}
        >
          <div>
            <StatusCommon useColor status={value.toUpperCase()} variant='switch' />
          </div>
        </Popconfirm>
      )
    },
    {
      title: 'Áp dụng phí',
      dataIndex: 'isFeeActive',
      key: 'isFeeActive',
      width: 150,
      align: 'center' as const,
      fixed: isMobile ? false : 'right',
      render: (value: string, record) => (
        <Popconfirm
          cancelText={t('common.popConfirm.cancelText')}
          okText={t('common.popConfirm.okText')}
          title={`${t('common.popConfirm.title')} ${value.toUpperCase() === STATUS_COMMON.ACTIVE ? t('common.tooltip.status_inactive').toLowerCase() : t('common.tooltip.status_active').toLowerCase()}?`}
          placement='top'
          onConfirm={() => handleUpdateStatus('statusFee', record)}
        >
          <div>
            <StatusCommon
              useColor
              status={value.toUpperCase()}
              variant='switch'
              checkedChildren='Áp dụng'
              unCheckedChildren='Không'
            />
          </div>
        </Popconfirm>
      )
    },

    {
      title: t('common.action'),
      key: 'action',
      align: 'center' as const,
      fixed: 'right',
      width: 100,
      render: (_, record) => {
        return (
          <Flex gap={8} align='center' justify='center'>
            <Tooltip placement='top' title={t('common.tooltip.detail')}>
              <Button onClick={() => handleDetail(record)} type='text' icon={<BiDetail size={22} />} />
            </Tooltip>
          </Flex>
        )
      }
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Table
      pagination={{
        pageSize: queryListPaymentConfigParams.data.pageSize || DEFAULT_PAGE_SIZE,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total) => `${t('common.paginate.total')} ${total} cấu hình`,
        total: dataQuery.data?.data.pagination.total || 0,
        current: queryListPaymentConfigParams.data.page || 1
      }}
      loading={dataQuery.isLoading}
      rowKey={(record) => record.id}
      onChange={(paginate) => handlePaginate(paginate)}
      className='label-table-center'
      dataSource={data}
      columns={columns}
      scroll={{ x: 'max-content' }}
    ></Table>
  )
}

export default PaymentConfigTable
