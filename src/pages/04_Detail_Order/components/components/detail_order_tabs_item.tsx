//node_modules
//components
//hooks
//utils
//contexts
//constants

import { DEFAULT_PAGE_SIZE } from '@/constants'
import { DataOrderContext } from '@/context'
import type { OrderItems } from '@/types'
import { formatMoney } from '@/utils'
import { Flex, Table, Typography, type TableColumnsType } from 'antd'
import { use } from 'react'
import { useTranslation } from 'react-i18next'
import { MdOutlineSimCard } from 'react-icons/md'

//styles
const { Text } = Typography
const DetailOrderTabsItems = () => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  const { dataOrder: data } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const calculateTotal = (quantity: number, price: number) => {
    return quantity * price
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType<OrderItems> = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'bundle',
      width: 160,
      key: 'symbol',
      fixed: 'left',
      render: (value, data) => (
        <Flex gap={8} align='center'>
          <MdOutlineSimCard size={32} />
          <Flex vertical>
            <Text strong>{value}</Text>
            <Text style={{ fontSize: 13 }} type='secondary'>
              {data.description}
            </Text>
          </Flex>
        </Flex>
      )
    },

    {
      title: 'Đơn giá',
      dataIndex: 'price',
      width: 120,
      key: 'symbol',
      align: 'right',
      render: (value) => <Text>{formatMoney(value)}</Text>
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      width: 60,
      key: 'symbol',
      align: 'center',
      render: (value) => <Text>x {value}</Text>
    },
    {
      title: 'Thành tiền',
      dataIndex: 'price',
      width: 150,
      key: 'symbol',
      align: 'right',
      render: (value, record) => <Text>{formatMoney(calculateTotal(record?.quantity || 0, value || 0))}</Text>
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Table
      loading={!data?.orderItems}
      showHeader={false}
      dataSource={data?.orderItems}
      columns={columns}
      pagination={
        Number(data?.orderItems.length) > DEFAULT_PAGE_SIZE && {
          pageSize: DEFAULT_PAGE_SIZE,
          showTotal: (total) => `${t('common.paginate.total')} ${total} sản phẩm`,
          total: data?.orderItems.length
        }
      }
    ></Table>
  )
}

export default DetailOrderTabsItems
