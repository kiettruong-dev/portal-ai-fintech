//node_modules
import { Flex } from 'antd'
//components
import ExchangeRateHeader from './components/exchange_rate_header'
import ExchangeRateFilter from './components/exchange_rate_filter'
import ExchangeRateTable from './components/exchange_rate_table'
//hooks
//utils
//contexts
//constants

//styles
const ExchangeRatePage = () => {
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
      <ExchangeRateHeader />
      <ExchangeRateFilter />
      <ExchangeRateTable />
    </Flex>
  )
}

export default ExchangeRatePage
