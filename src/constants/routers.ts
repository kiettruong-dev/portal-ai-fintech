export const ROUTES = {
  PUBLIC: {
    LOGIN: '/login',
    UNAUTHORIZED: '/unauthorized'
  },
  PRIVATE: {
    ADMIN: {
      ROOT_ADMIN: '/transactions',
      DETAIL_STAFF: '/staff/detail/:id',
      HISTORY_LOGIN_STAFF: '/staff/history/login',
      HISTORY_STATUS_STAFF: '/staff/history/status',

      //PAYMENT CONFIG
      PAYMENT_CONFIG: '/payment-config',
      //ORDER
      ORDER_HISTORY: '/order',
      DETAIL_ORDER: '/order/:id',
      ORDER_REFUND: '/refund',
      //EXCHANGE RATE
      EXCHANGE_RATE: '/exchange-rate-config',
      //STATISTICAL
      STATISTICAL: '/statistical',
      //CUSTOMER
      CUSTOMER: '/customer',
      DETAIL_CUSTOMER: '/customer/:id'
    },
    EDITOR: {
      BLOG: '/blog'
    }
  }
}
