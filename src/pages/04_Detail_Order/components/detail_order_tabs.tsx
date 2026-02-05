//node_modules
import { Collapse, Typography, type CollapseProps } from 'antd'
//components
import DetailOrderTabsItems from './components/detail_order_tabs_item'
import DetailOrderTabsPayment from './components/detail_order_tabs_payment'
import DetailOrderTabsOther from './components/detail_order_tabs_other'
//hooks
//utils
//contexts
//constants

//styles
const { Title } = Typography
const DetailOrderTabs = () => {
  // -------------------------- VAR ---------------------------
  const panelStyle: React.CSSProperties = {
    marginBottom: 20,
    background: 'white'
  }

  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: <Title level={4}>Thông tin sản phẩm</Title>,
      children: <DetailOrderTabsItems />,
      style: panelStyle
    },
    {
      key: '2',
      label: <Title level={4}>Thông tin thanh toán</Title>,
      children: <DetailOrderTabsPayment />,
      style: panelStyle
    },
    {
      key: '3',
      label: <Title level={4}>Thông tin giao dịch</Title>,
      children: <DetailOrderTabsOther />,
      style: panelStyle
    }
  ]
  const activeKey: string[] = items.map((item) => item.key as string)
  // -------------------------- MAIN --------------------------

  return <Collapse expandIconPosition='end' ghost items={items} defaultActiveKey={activeKey} />
}

export default DetailOrderTabs
