import { ROUTES } from '@/constants'
import PaymentConfigPage from '@/pages/03_Payment_Config/payment_config_page'
import DetailOrderPage from '@/pages/04_Detail_Order/detail_order_page'
import HistoryOrderPage from '@/pages/04_History_Order/history_order_page'
import ExchangeRatePage from '@/pages/05_Exchange_Rate/exchange_rate_page'
import HistoryRefundPage from '@/pages/06_History_Refund/history_refund_page'
import StatisticalPage from '@/pages/08_Statistical/statistical_page'
import CustomersPage from '@/pages/09_Customers/customers_page'
import CustomerDetailPage from '@/pages/10_Customer_Detail/customer_detail_page'

export const ADMIN_ROUTER = [
  {
    path: ROUTES.PRIVATE.ADMIN.PAYMENT_CONFIG,
    element: <PaymentConfigPage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.ROOT_ADMIN,
    element: <HistoryOrderPage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.DETAIL_ORDER,
    element: <DetailOrderPage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.EXCHANGE_RATE,
    element: <ExchangeRatePage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.ORDER_REFUND,
    element: <HistoryRefundPage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.STATISTICAL,
    element: <StatisticalPage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.CUSTOMER,
    element: <CustomersPage />
  },
  {
    path: ROUTES.PRIVATE.ADMIN.DETAIL_CUSTOMER,
    element: <CustomerDetailPage />
  }
]

export const EDITOR_ROUTER = [
  {
    path: ROUTES.PRIVATE.EDITOR.BLOG,
    element: <div style={{ color: 'blue' }}>Editor blog</div>
  }
]
