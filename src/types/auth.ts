import type { BaseResponse } from './common'

export interface LoginType {
  email: string
  password: string
}

export interface ResponseLoginType {
  access_token: string
  refresh_token: string
  role: string
}

export interface ResponseRefreshType {
  access_token: string
  role: string
}

export interface ResponseAuthType {
  id: string
  email: string
  fullName: string
  status: string
  role: string
  createdAt: string
  updatedAt: string
  lastLogin: string
}

export type ResponseAuth = BaseResponse<ResponseLoginType>
export type ResponseProfile = BaseResponse<ResponseAuthType>
export type ResponseRefresh = BaseResponse<ResponseRefreshType>
