//node_modules
import { Flex } from 'antd'
//components
import TicketsTable from './components/tickets_table'
import TicketsHeader from './components/tickets_header'
import TicketsFilter from './components/tickets_filter'
//hooks
//utils
//contexts
//constants

//styles
const TicketsPage = () => {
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
      <TicketsHeader />
      <TicketsFilter />
      <TicketsTable />
    </Flex>
  )
}

export default TicketsPage
