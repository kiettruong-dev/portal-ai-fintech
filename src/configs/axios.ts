import axios, { AxiosError } from 'axios'
import Cookies from 'js-cookie'
import { getToken, setAccessToken } from '@/utils'
import type { ResponseRefreshType } from '@/types'
import { KEY_LOCAL } from '@/constants'
import { API_URL } from '@/apis'

const api = axios.create({
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    withCredentials: true
  }
})

api.interceptors.request.use(
  (config) => {
    const { accessToken } = getToken()
    const newConfig = { ...config }
    if (accessToken) {
      newConfig.headers['Authorization'] = `Bearer ${accessToken}`
    }
    return newConfig
  },
  (error) => {
    return Promise.reject(error)
  }
)

let refreshTokenRequest: any = null

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const { accessToken } = getToken()
    if (error.response?.status === 401 && accessToken) {
      refreshTokenRequest = refreshTokenRequest || handleTokenExpired()
      const result = refreshTokenRequest
      return result
        .then(({ accessToken }: ResponseRefreshType) => {
          setAccessToken(accessToken)
          refreshTokenRequest = null

          api.defaults.headers['Authorization'] = `Bearer ${accessToken}`
          // recall request with new token
          const newConfig = {
            ...error.config,
            headers: {
              ...error.config?.headers,
              Authorization: `Bearer ${accessToken}`
            }
          }
          return api(newConfig)
        })
        .catch((error) => {
          console.log('error: ', error)
          // Cookies.remove(KEY_LOCAL.ACCESS_TOKEN)
          // location.reload()
        })
    }
    return Promise.reject(error)
  }
)
const handleTokenExpired = () => {
  return new Promise(async (resolve, reject) => {
    axios
      .post(
        API_URL.REFRESH_TOKEN,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
            withCredentials: true
          }
        }
      )
      .then((response) => {
        const { accessToken } = response.data.data
        resolve({ accessToken })
      })
      .catch((err) => {
        reject(err)
      })
  })
}

export default api
