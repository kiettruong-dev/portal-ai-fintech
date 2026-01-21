//node_modules
import { Flex } from 'antd'
//components
import PaymentConfigTable from './components/payment_config_table'
import PaymentConfigHeader from './components/payment_config_header'
import PaymentConfigFilter from './components/payment_config_filter'
//hooks
//utils
//contexts
//constants

//styles
const PaymentConfigPage = () => {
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
      <PaymentConfigHeader />
      <PaymentConfigFilter />
      <PaymentConfigTable />
    </Flex>
  )
}

export default PaymentConfigPage
