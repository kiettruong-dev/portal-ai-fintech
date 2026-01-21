import { Flex } from 'antd'
import HistoryRefundTable from './components/history_refund_table'
import HistoryRefundHeader from './components/history_refund_header'
import HistoryRefundFilter from './components/history_refund_filter'

const HistoryRefundPage = () => {
  return (
    <Flex className='container-body' gap={20}>
      <HistoryRefundHeader />
      <HistoryRefundFilter />
      <HistoryRefundTable />
    </Flex>
  )
}

export default HistoryRefundPage
