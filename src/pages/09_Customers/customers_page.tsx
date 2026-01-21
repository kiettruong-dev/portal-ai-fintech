//node_modules
import { Flex } from 'antd'
import CustomerHeader from './components/customer_header'
import CustomerFilter from './components/customer_filter'
import CustomerTable from './components/customer_table'

//components
//hooks
//utils
//contexts
//constants
//styles
const CustomersPage = () => {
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
      <CustomerHeader />
      <CustomerFilter />
      <CustomerTable />
    </Flex>
  )
}

export default CustomersPage
