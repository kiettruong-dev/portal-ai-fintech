//node_modules
import { Flex } from 'antd'
//components
import StatisticalContent from './components/statistical_content'
import StatisticalHeader from './components/statistical_header'
//hooks
//utils
//contexts
//constants

//styles
const StatisticalPage = () => {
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
      <StatisticalHeader />
      <StatisticalContent domain='.store' />
    </Flex>
  )
}

export default StatisticalPage
