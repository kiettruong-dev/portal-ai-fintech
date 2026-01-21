export interface BaseResponse<T> {
  statusCode: string
  message: string
  data: T
}

export interface BaseResponseWithPagination<T> {
  statusCode: string
  message: string
  data: T
  total: number
  page: number
  pageSize: number
}

export interface PaginatedRequest {
  page?: number
  pageSize?: number
}
