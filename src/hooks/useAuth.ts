import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import Cookies from 'js-cookie'
import { DEFAULT_ERROR, KEY_LOCAL, KEY_QUERY } from '@/constants'
import type { LoginType } from '@/types'
import { apiAuth } from '@/apis/api_auth'
import { getToken, setAccessToken, setKeyLocalStorage, setRefreshToken } from '@/utils'
import { useNavigate } from 'react-router-dom'
export const useAuth = () => {
  const queryClient = useQueryClient()
  const { accessToken } = getToken()
  const navigate = useNavigate()
  const queryAccessToken = useQuery({
    queryKey: [KEY_QUERY.ACCESS_TOKEN],
    queryFn: () => accessToken,
    initialData: accessToken
  })

  const queryAccount = useQuery({
    queryKey: [KEY_QUERY.ACCOUNT],
    enabled: !!accessToken,
    select: (data) => data,
    queryFn: async () => {
      try {
        const response = await apiAuth.getUser()
        return response
      } catch (_) {
        Cookies.remove(KEY_LOCAL.ACCESS_TOKEN)
        queryClient.setQueryData([KEY_QUERY.ACCOUNT], null)
        queryClient.setQueryData([KEY_QUERY.ACCESS_TOKEN], null)
        return
      }
    }
  })

  const mutationLogin = useMutation({
    mutationFn: (data: LoginType) => apiAuth.login(data),
    onError: (error: any) => {
      const { message: messageAxios } = error?.response?.data
      if (messageAxios === 'Unauthorized') {
        message.error('Tài khoản hoặc mật khẩu không hợp lệ!')
      } else {
        message.error(error?.response.data.message || DEFAULT_ERROR)
      }
    },
    onSuccess: (data) => {
      const { access_token, refresh_token, role } = data.data
      console.log('role: ', role)
      window.scrollTo(0, 0)
      queryClient.setQueryData([KEY_QUERY.ACCESS_TOKEN], access_token)
      setAccessToken(access_token)
      setRefreshToken(refresh_token)
      setKeyLocalStorage(KEY_LOCAL.ROLE, role.toUpperCase())
      message.success('Đăng nhập thành công')
    }
  })

  const mutationLogout = useMutation({
    mutationFn: () => apiAuth.logout(),
    onError: (error: any) => {
      message.error(error?.response.data.message || error?.data.message || DEFAULT_ERROR)
    },
    onSuccess: () => {
      Cookies.remove(KEY_LOCAL.ACCESS_TOKEN)
      Cookies.remove(KEY_LOCAL.REFRESH_TOKEN)
      queryClient.setQueryData([KEY_QUERY.ACCESS_TOKEN], null)
      localStorage.removeItem(KEY_LOCAL.ROLE)
      message.success('Đăng xuất thành công')
      navigate('/')
    }
  })

  return {
    mutationLogin,
    accessToken: queryAccessToken.data,
    mutationLogout,
    queryAccount
  }
}
