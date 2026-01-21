//node_modules
import { useQuery } from '@tanstack/react-query'
import { Button, Table, Tooltip, Typography, type PaginationProps, type TableColumnsType } from 'antd'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import { BiDetail } from 'react-icons/bi'
//components
import { StatusCommon } from '@/components'
//hooks
import { useExchangeRateConfig, useModal } from '@/hooks'
//utils
import { formatMoney } from '@/utils'
//contexts
//constants
import { DEFAULT_PAGE_SIZE, FORMAT_DATE, KEY_MODAL } from '@/constants'
import type { ExchangeRateConfigItem } from '@/types'
import { use } from 'react'
import { BreakPointContext } from '@/context'
//styles
const { Text } = Typography
const ExchangeRateTable = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  const { todoQuery, queryListExchangeRateConfigParams, handleChangeParamsListExchangeRateConfig } =
    useExchangeRateConfig()
  const queryData = useQuery(todoQuery.listExchangeRateConfig())
  const data = queryData.data?.data
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handlePaginate = (pagination: PaginationProps) => {
    handleChangeParamsListExchangeRateConfig({
      ...queryListExchangeRateConfigParams.data,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || DEFAULT_PAGE_SIZE
    })
  }
  const handleDetail = (record: ExchangeRateConfigItem) => {
    handleOpenModal({
      type: KEY_MODAL.DETAIL_EXCHANGE_RATE,
      title: 'Chi tiết cấu hình tỷ giá',
      open: true,
      propsModal: {
        width: 600
      },
      data: record
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<ExchangeRateConfigItem> = [
    {
      title: 'Cặp tiền tệ',
      key: 'currency',
      width: 200,
      align: 'center',
      render: (_, record) => (
        <Text>
          {record.baseCurrency} {'->'} {record.targetCurrency}
        </Text>
      )
    },
    {
      title: 'Tỷ giá gốc',
      dataIndex: 'baseRate',
      key: 'baseRate',
      align: 'center',
      width: 200,
      render: (text, record) => (
        <Text>
          {formatMoney(text, 0, 10)} {record.targetCurrency}
        </Text>
      )
    },
    {
      title: 'Giá trị on-top (%)',
      dataIndex: 'onTopValue',
      key: 'onTopValue',
      align: 'center',
      width: 200,
      render: (text) => <Text>{formatMoney(text, 0, 10)}</Text>
    },
    {
      title: 'Giá bán ra',
      dataIndex: 'finalRate',
      key: 'finalRate',
      align: 'center',
      width: 200,
      render: (text, record) => (
        <Text>
          {formatMoney(text, 0, 10)} {record.targetCurrency}
        </Text>
      )
    },
    {
      title: 'Thời gian cập nhật tỷ giá',
      dataIndex: 'fetchedRateAt',
      key: 'fetchedRateAt',
      align: 'center',
      width: 200,
      render: (text) => <Text>{dayjs(text).format(FORMAT_DATE)}</Text>
    },
    {
      title: t('common.status'),
      dataIndex: 'status',
      key: 'status',
      width: 180,
      align: 'center' as const,
      fixed: isMobile ? false : 'right',
      render: (text) => <StatusCommon useColor upperCase status={text.toUpperCase()} variant='text'></StatusCommon>
    },
    {
      title: t('common.action'),
      key: 'action',
      align: 'center' as const,
      fixed: 'right',
      width: 100,
      render: (_, record) => {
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
        pageSize: queryListExchangeRateConfigParams.data.pageSize || DEFAULT_PAGE_SIZE,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total) => `${t('common.paginate.total')} ${total} cấu hình`,
        total: queryData.data?.total || 0,
        current: queryListExchangeRateConfigParams.data.page || 1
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
export default ExchangeRateTable
