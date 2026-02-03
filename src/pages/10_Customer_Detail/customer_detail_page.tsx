//node_modules
import Flex from 'antd/es/flex'
import { Divider, Tabs, type TabsProps } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
//components
import { Breadcrumb } from '@/components'
import CustomerDetailInfo from './components/customer_detail_info'
//hooks
import { useCustomer } from '@/hooks'
//utils
//contexts
//constants
import { ROUTES } from '@/constants'
import CustomerDetailOrders from './components/customer_detail_orders'
import CustomerDetailActive from './components/customer_detail_active'
import CustomerDetailStatistics from './components/customer_detail_statistics'
//styles
const CustomerDetailPage = () => {
  // -------------------------- VAR ---------------------------
  const { id } = useParams()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery } = useCustomer()
  const queryData = useQuery(todoQuery.detailCustomer(id || ''))
  const customer = queryData.data?.data
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const items: TabsProps['items'] = [
    {
      key: '1',
      label: 'Lịch sử đơn hàng',
      children: <CustomerDetailOrders customerId={id || ''} />
    },
    {
      key: '2',
      label: 'Lịch sử hoạt động',
      children: (
        <CustomerDetailActive
          authMethod={customer?.authMethod || ''}
          createdAt={customer?.createdAt || ''}
          lastLoginAt={customer?.lastLogin || ''}
          updatedAt={customer?.updatedAt || ''}
        />
      )
    }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={16}>
      <Breadcrumb
        currentTitle={customer?.fullName || 'Chi Tiết Khách Hàng'}
        preTitle='Danh Sách Khách Hàng'
        router={ROUTES.PRIVATE.ADMIN.CUSTOMER}
      />
      <Flex vertical className='container-body'>
        {/* info */}
        <CustomerDetailInfo customer={customer} />
        <Divider />
        {/* statistics */}
        <CustomerDetailStatistics customerId={id || ''} />
        {/* Tab Section */}
        <Flex vertical style={{ marginTop: '48px' }}>
          <Tabs defaultActiveKey='1' items={items} />
        </Flex>
      </Flex>
    </Flex>
  )
}

export default CustomerDetailPage
