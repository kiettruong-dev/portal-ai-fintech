//node_modules
import { Flex } from 'antd'
//components
import HistoryOrderTable from './components/history_order_table'
import HistoryOrderFilter from './components/history_order_filter'
import HistoryOrderHeader from './components/history_order_header'
//hooks
//utils
//contexts
//constants

//styles
const HistoryOrderPage = () => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex className='container-body' gap={20}>
      <HistoryOrderHeader />
      <HistoryOrderFilter />
      <HistoryOrderTable />
    </Flex>
  )
}

export default HistoryOrderPage
