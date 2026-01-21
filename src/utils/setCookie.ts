import { KEY_LOCAL } from '@/constants'
import CryptoJS from 'crypto-js'
import Cookies from 'js-cookie'
export const setAccessToken = (accessToken: string) => {
  try {
    const CRYPTO_KEY = import.meta.env.VITE_CRYPTO_KEY || ''
    const encryptedData = CryptoJS.AES.encrypt(accessToken, CRYPTO_KEY).toString()
    Cookies.set(KEY_LOCAL.ACCESS_TOKEN, encryptedData)
  } catch (error) {
    console.log('error set token: ', error)
    Cookies.remove(KEY_LOCAL.ACCESS_TOKEN)
    return ''
  }
}
export const setRefreshToken = (refreshToken: string) => {
  try {
    const CRYPTO_KEY = import.meta.env.VITE_CRYPTO_KEY || ''
    const encryptedData = CryptoJS.AES.encrypt(refreshToken, CRYPTO_KEY).toString()
    Cookies.set(KEY_LOCAL.REFRESH_TOKEN, encryptedData)
  } catch (error) {
    console.log('error set token: ', error)
    Cookies.remove(KEY_LOCAL.REFRESH_TOKEN)
    return ''
  }
}

export const setKeyLocalStorage = (key: string, value: string) => {
  const roleHash = CryptoJS.AES.encrypt(value, import.meta.env.VITE_CRYPTO_KEY).toString()
  localStorage.setItem(key, roleHash)
}

export const getKeyLocalStorage = (key: string) => {
  try {
    const CRYPTO_KEY = import.meta.env.VITE_CRYPTO_KEY || ''
    const keyTook = localStorage.getItem(key) || ''
    const cipherAccessText = CryptoJS.AES.decrypt(keyTook, CRYPTO_KEY)
    const decryptedRoleData = cipherAccessText.toString(CryptoJS.enc.Utf8)
    return decryptedRoleData
  } catch (error) {
    console.log('error get token: ', error)
    localStorage.removeItem(key)
    return ''
  }
}

interface Token {
  accessToken: string
  refreshToken: string
}

export const getToken = (): Token => {
  try {
    const CRYPTO_KEY = import.meta.env.VITE_CRYPTO_KEY || ''
    const accessToken = Cookies.get(KEY_LOCAL.ACCESS_TOKEN) || ''
    const cipherAccessText = CryptoJS.AES.decrypt(accessToken, CRYPTO_KEY)
    const decryptedAccessData = cipherAccessText.toString(CryptoJS.enc.Utf8)

    const refreshToken = Cookies.get(KEY_LOCAL.REFRESH_TOKEN) || ''
    const cipherRefreshText = CryptoJS.AES.decrypt(refreshToken, CRYPTO_KEY)
    const decryptedRefreshData = cipherRefreshText.toString(CryptoJS.enc.Utf8)
    return { accessToken: decryptedAccessData, refreshToken: decryptedRefreshData }
  } catch (error) {
    console.log('error get token: ', error)
    Cookies.remove(KEY_LOCAL.ACCESS_TOKEN)
    return { accessToken: '', refreshToken: '' }
  }
}
