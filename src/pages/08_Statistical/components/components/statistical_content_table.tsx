//node_modules
//components
//hooks
//utils
//contexts
//constants

import { Table, Typography, type TableColumnsType } from 'antd'
import { Wrapper } from '../../styled'
import { formatMoney } from '@/utils'
import { useStatistical } from '@/hooks'
import { useQuery } from '@tanstack/react-query'

//styles
const { Text } = Typography
const StatisticalContentTable = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery } = useStatistical()
  const queryData = useQuery(todoQuery.statisticalRevenue())
  const summary = queryData.data?.summary
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const columns: TableColumnsType = [
    {
      title: 'Cổng thanh toán',
      dataIndex: 'paymentGateway',
      key: 'paymentGateway',
      align: 'center'
    },
    {
      title: 'Phương thức thanh toán',
      dataIndex: 'method',
      key: 'method',
      align: 'center'
    },
    {
      title: 'Doanh thu',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      align: 'center',
      render: (value: number, record) => (
        <Text style={{ textAlign: 'right' }}>
          {formatMoney(value)} {record.currency}
        </Text>
      )
    },
    {
      title: 'Số lượng giao dịch',
      dataIndex: 'orderCount',
      key: 'orderCount',
      align: 'center'
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Wrapper>
      <Table pagination={false} columns={columns} dataSource={summary}></Table>
    </Wrapper>
  )
}

export default StatisticalContentTable
