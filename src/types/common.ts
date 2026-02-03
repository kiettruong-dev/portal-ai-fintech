export interface BaseResponse<T> {
  statusCode: string
  success: boolean
  data: T
  message: string
  timestamp: string
  traceId: string
}

export interface BaseResponseWithPagination<T> {
  data: {
    items: T[]
    pagination: Pagination
  }
  message: string
  statusCode: number
  success: boolean
  timestamp: string
  traceId: string
}
interface Pagination {
  total: number
  page: number
  pageSize: number
}

export interface PaginatedRequest {
  page?: number
  pageSize?: number
}
