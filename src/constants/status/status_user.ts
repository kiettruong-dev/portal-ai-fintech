export const STATUS_PURCHASE = {
  UNVERIFIED: 'UNVERIFIED',
  VERIFIED: 'VERIFIED',
  BLOCKED: 'BLOCKED'
}

export const STATUS_CUSTOMER = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING'
}

export const STATUS_VNAME_CUSTOMER: Record<string, string> = {
  [STATUS_CUSTOMER.ACTIVE]: 'Đang hoạt động',
  [STATUS_CUSTOMER.INACTIVE]: 'Không hoạt động',
  [STATUS_CUSTOMER.PENDING]: 'Đang chờ xác minh'
}

export const STATUS_VNAME_PURCHASE: Record<string, string> = {
  [STATUS_PURCHASE.VERIFIED]: 'Đã xác minh',
  [STATUS_PURCHASE.BLOCKED]: 'Bị chặn',
  [STATUS_PURCHASE.UNVERIFIED]: 'Chưa xác minh'
}
