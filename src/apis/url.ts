export const API_URL = {
  LOGIN: '/v1/auth/login',
  INFORMATION: '/v1/user/self',
  REFRESH_TOKEN: '/v1/auth/refresh-token',
  LOGOUT: '/v1/auth/logout',
  //TOKEN SUPPORT
  TOKEN: '/v1/tokens',
  //PAYMENT CONFIG
  PAYMENT_CONFIG: '/v1/payment-config',
  //ORDER
  ORDER: '/v1/orders',
  //EXCHANGE RATE
  EXCHANGE_RATE_CONFIG: '/v1/exchange-rate-config',
  //REFUND
  BANKS: '/v1/refunds/banks',
  REFUND_GPAY: '/v1/refunds/gpay',
  REFUND_PAYPAL: '/v1/orders/refund',
  REFUND_CRYPTO: '/v1/refunds/crypto',
  REFUNDS: '/v1/orders/refunds',
  //TICKET
  TICKET: '/v1/ticket',
  //STATISTICAL
  STATISTICAL_REVENUE_SUMMARY: '/v1/statistical/revenue/summary',
  //CUSTOMER
  CUSTOMER: '/v1/customers',
  DETAIL_CUSTOMER: '/v1/customers/:customerId',
  LIST_ORDER_BY_CUSTOMER: '/v1/customers/:customerId/orders',
  STATISTICAL_CUSTOMER_PURCHASE: '/v1/statistical/customers/:customerId/orders'
}
