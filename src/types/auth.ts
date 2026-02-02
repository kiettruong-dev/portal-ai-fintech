import type { BaseResponse } from './common'

export interface LoginType {
  email: string
  password: string
}

export interface ResponseLoginType {
  accessToken: string
  role: string
}

export interface ResponseRefreshType {
  accessToken: string
  role: string
}

export interface ResponseAuthType {
  id: string
  code: string
  email: string
  method: string
  status: string
  roleId: number
  createdAt: string
  updatedAt: string
  lastLogin: string
  role: string
  isSetPassword: boolean
}

export type ResponseAuth = BaseResponse<ResponseLoginType>
export type ResponseProfile = BaseResponse<ResponseAuthType>
export type ResponseRefresh = BaseResponse<ResponseRefreshType>
