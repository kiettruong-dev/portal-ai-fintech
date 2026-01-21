import { banks } from '@/constants'

export const hightLightByUrl = (menus: any, pathname: any) => {
  for (const menu of menus) {
    if (menu.url === pathname) {
      return menu.key
    } else if (menu.children) {
      const childLabel: any = hightLightByUrl(menu.children, pathname)
      if (childLabel) {
        return childLabel
      }
    }
  }
  return null
}
export const findLabelByUrl = (menus: any, pathname: any) => {
  for (const menu of menus) {
    if (menu.url === pathname) {
      return menu.label
    } else if (menu.children) {
      const childLabel: any = findLabelByUrl(menu.children, pathname)
      if (childLabel) {
        return childLabel
      }
    }
  }
  return null
}

export const renderNumericalOrder = (index: number, currentPage: number, pageSize: number) => {
  return (currentPage - 1) * pageSize + index + 1
}

export const useSortText = (text: string | undefined | null, start: number | undefined, end: number | undefined) => {
  const endIndex = end
  const startIndex = start
  if (!text) return null
  const fistLetter = text?.slice(0, startIndex)
  const endLetter = text?.slice(text?.length - Number(endIndex) || startIndex, text?.length)
  if (startIndex === undefined && endIndex === undefined) {
    return text
  }
  if (startIndex !== undefined && endIndex !== undefined) {
    return `${fistLetter}...${endLetter}`
  }
  if (startIndex !== undefined) return `...${endLetter}`
  if (endIndex !== undefined) return `${fistLetter}...`
}

export const calcSizeOptions = (total: number) => {
  let batch = 20
  if (total >= 500) {
    batch = 50
  }
  const result: any[] = []

  for (let i = 10; i <= total; i = i + batch) {
    result.push({
      value: i,
      label: `${i} giao dịch`
    })
  }

  if (total % 10 === 0) return result
  result[result.length - 1]
  result.push({
    value: total,
    label: `Tất cả giao dịch`
  })
  return result
}

export const formatMoney = (number: number | string, min?: number, max?: number, currency?: string): string => {
  const num = Number(number)
  if (!num) return '0'

  const isZeroDecimal = num % 1 === 0
  const shouldHideDecimals = isZeroDecimal || currency === 'VNDC'

  return num.toLocaleString('en', {
    minimumFractionDigits: shouldHideDecimals ? 0 : (min ?? 0),
    maximumFractionDigits: shouldHideDecimals ? 0 : (max ?? 2)
  })
}

export const generatePassword = (length = 8): string => {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const lower = 'abcdefghijklmnopqrstuvwxyz'
  const numbers = '0123456789'
  const all = upper + lower + numbers

  let password = ''
  password += upper[Math.floor(Math.random() * upper.length)]
  password += lower[Math.floor(Math.random() * lower.length)]
  password += numbers[Math.floor(Math.random() * numbers.length)]

  for (let i = 3; i < length; i++) {
    password += all[Math.floor(Math.random() * all.length)]
    console.log('password: ', password)
  }

  return password
    .split('')
    .sort(() => 0.5 - Math.random())
    .join('')
}
export const calculateExchangeRate = (baseRate: number, onTopValue: number): number => {
  const finalRate = baseRate * (1 + onTopValue / 100)
  return Number(finalRate.toFixed(10))
}
export const renderNameBank = (bankCode: string | undefined | null) => {
  if (!bankCode) return null
  const findBank = banks?.find((bank) => bank?.code === bankCode)
  return findBank?.shortName
}
