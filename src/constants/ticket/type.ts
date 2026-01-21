export const TYPE_TICKET = {
  PAYMENT_ISSUE: 'PAYMENT_ISSUE', // lỗi thanh toán
  ORDER_NOT_RECEIVED: 'ORDER_NOT_RECEIVED', // không nhận được esim
  ACTIVATION_ISSUE: 'ACTIVATION_ISSUE', // lỗi kích hoạt
  OTHER: 'OTHER' // khác
}

export const TYPE_TICKET_VN = {
  [TYPE_TICKET.PAYMENT_ISSUE]: 'Lỗi thanh toán',
  [TYPE_TICKET.ORDER_NOT_RECEIVED]: 'Không nhận được esim',
  [TYPE_TICKET.ACTIVATION_ISSUE]: 'Lỗi kích hoạt',
  [TYPE_TICKET.OTHER]: 'Khác'
}
