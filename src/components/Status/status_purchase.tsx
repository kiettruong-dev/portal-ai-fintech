//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
//components
//hooks
//utils
//contexts
//constants
import { STATUS_PURCHASE } from '@/constants/status/status_user'
//styles
interface StatusPurchaseProp {
  variant: 'text' | 'tag'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
  checkedChildren?: string
  unCheckedChildren?: string
}
const { Text } = Typography
const StatusPurchase = ({ variant, status, upperCase, useColor, fontSize = 16 }: StatusPurchaseProp) => {
  // -------------------------- VAR ---------------------------
  const STATUS_VNAME: Record<string, string> = {
    [STATUS_PURCHASE.VERIFIED]: 'Đã xác minh',
    [STATUS_PURCHASE.BLOCKED]: 'Bị chặn',
    [STATUS_PURCHASE.UNVERIFIED]: 'Chưa xác minh'
  }
  const mappingStatusCommon = {
    [STATUS_PURCHASE.VERIFIED]: {
      color: useColor ? '#52c41a' : '#ecffda',
      text: STATUS_VNAME[status],
      textColor: '#389e0d'
    },
    [STATUS_PURCHASE.UNVERIFIED]: {
      color: useColor ? '#faad14' : '#fff7e6',
      text: STATUS_VNAME[status],
      textColor: '#faad14'
    },
    [STATUS_PURCHASE.BLOCKED]: {
      color: useColor ? '#ff4d4f' : '#ffccc7',
      text: STATUS_VNAME[status],
      textColor: '#cf1322'
    }
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const renderStatusCommon = useMemo(() => {
    if (!status) return null
    return mappingStatusCommon[status]
  }, [mappingStatusCommon, status])
  // -------------------------- MAIN --------------------------
  switch (variant) {
    case 'tag':
      return (
        <Tag
          style={{
            fontSize: '16px',
            padding: '2px 6px',
            margin: 0,
            width: '100%',
            textAlign: 'center',
            borderRadius: '8px',
            color: renderStatusCommon?.textColor
          }}
          bordered={false}
          color={renderStatusCommon?.color}
        >
          {renderStatusCommon?.text.toUpperCase()}
        </Tag>
      )

    case 'text':
      return (
        <Text
          style={{
            textTransform: upperCase ? 'uppercase' : 'none',
            color: useColor ? renderStatusCommon?.color : '',
            fontSize: `${fontSize}px`
          }}
        >
          {renderStatusCommon?.text}
        </Text>
      )

    default:
      break
  }
}

export default StatusPurchase
