export interface FilterStatisticalRevenue {
  from?: string | null
  to?: string | null
  paymentGateway?: string | string[] | null
  method?: string | string[] | null
  status?: string | null
}
export interface ResponseStatisticalRevenue {
  summary: [
    {
      paymentGateway: string
      currency: string
      method: string
      totalAmount: number
      orderCount: number
    }
  ]
  totalRevenue: number
  totalOrders: number
  period: {
    from: null
    to: null
  }
}
