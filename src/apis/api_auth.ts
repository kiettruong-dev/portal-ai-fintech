import api from '@/configs/axios'
import { API_URL } from './url'
import type { LoginType, ResponseAuth, ResponseProfile, ResponseRefresh } from '@/types'
import { getToken } from '@/utils'

const login = async (dataLogin: LoginType): Promise<ResponseAuth> => {
  const response = await api.post(API_URL.LOGIN, {
    email: dataLogin.email,
    password: dataLogin.password
  })
  return response.data
}
const refreshToken = async (): Promise<ResponseRefresh> => {
  const dataToken = getToken()
  return api.post(API_URL.REFRESH_TOKEN, { refreshToken: dataToken.refreshToken })
}
const logout = async () => {
  return api.delete(API_URL.LOGOUT)
}
const getUser = async (): Promise<ResponseProfile> => {
  const response = await api.get(API_URL.INFORMATION)
  return response.data
}
export const apiAuth = {
  login,
  getUser,
  refreshToken,
  logout
}
