export const DEFAULT_ERROR = 'Đã xảy ra lỗi. Vui lòng thử lại sau'
export const DEFAULT_NULL = '-----------'
export const FORMAT_DATE = 'HH:mm:ss - DD/MM/YYYY'
export const DEFAULT_PAGE_SIZE = 10
export const DEFAULT_PAGE = 1
export const DEFAULT_PAGE_SIZE_OPTIONS = ['10', '20', '50', '100']
export const TYPE_ON_TOP = {
  PERCENT: 'PERCENT'
}
export const ROLE = {
  ADMIN: 'ADMIN',
  EDITOR: 'EDITOR'
}
export const AUTH_METHOD = {
  MANUAL: 'MANUAL',
  GOOGLE: 'GOOGLE'
}
export const AUTH_METHOD_VN = {
  [AUTH_METHOD.MANUAL]: 'Thủ công',
  [AUTH_METHOD.GOOGLE]: 'Google'
}
export const ORDER_BY = {
  ASC: 'ASC',
  DESC: 'DESC'
}
export const ORDER_BY_VN = {
  [ORDER_BY.ASC]: 'TĂNG DẦN',
  [ORDER_BY.DESC]: 'GIẢM DẦN'
}
export const NOTIFICATION_CODE = {
  COMING_SOON: 'COMING_SOON',
  NOT_FOUND: 'NOT_FOUND',
  FORBIDDEN: 'FORBIDDEN'
}
export const DOMAIN = {
  COM: '.com.vn',
  STORE: '.store'
}
export type NotificationCodeType = keyof typeof NOTIFICATION_CODE
