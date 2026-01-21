export const STATUS_TICKET = {
  NEW: 'NEW',
  PROCESSING: 'PROCESSING',
  RESOLVED: 'RESOLVED',
  CLOSED: 'CLOSED'
}

export const STATUS_TICKET_VN = {
  [STATUS_TICKET.NEW]: 'Chờ xử lý',
  [STATUS_TICKET.PROCESSING]: 'Đang xử lý',
  [STATUS_TICKET.RESOLVED]: 'Thành công',
  [STATUS_TICKET.CLOSED]: 'Đã đóng'
}
export const STATUS_TICKET_SELECT = {
  [STATUS_TICKET.NEW]: 'Chờ xử lý',
  [STATUS_TICKET.PROCESSING]: 'Tiếp nhận xử lý',
  [STATUS_TICKET.RESOLVED]: 'Hoàn thành xử lý',
  [STATUS_TICKET.CLOSED]: 'Đóng ticket'
}
