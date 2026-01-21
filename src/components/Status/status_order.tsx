//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
// import { useTranslation } from 'react-i18next'
//components
//hooks
//utils
//contexts
//constants
import { STATUS_ORDER, STATUS_ORDER_VNAME } from '@/constants'
//styles
interface StatusCommonProp {
  variant: 'text' | 'tag' | 'tag2'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
}
const { Text } = Typography
const StatusOrder = ({ variant, status, upperCase, useColor, fontSize = 16 }: StatusCommonProp) => {
  // -------------------------- VAR ---------------------------

  const mappingStatusCommon = {
    [STATUS_ORDER.ORDER_PENDING_PAYMENT]: {
      color: '#fa8c16',
      colorPreset: 'gold',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_FAILED_PAYMENT]: {
      color: '#ff4d4f',
      colorPreset: 'red',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_EXPIRED_PAYMENT]: {
      color: '#722ed1',
      colorPreset: 'purple',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_CANCEL_PAYMENT]: {
      color: '#fa541c',
      colorPreset: 'volcano',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_VERIFYING_PAYMENT]: {
      color: '#13c2c2',
      colorPreset: 'cyan',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_PAYMENT_SUCCESS]: {
      color: '#1677ff',
      colorPreset: 'blue',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_SUCCESS]: {
      color: '#52c41a',
      colorPreset: 'green',
      text: STATUS_ORDER_VNAME[status]
    },

    // Giao hàng
    [STATUS_ORDER.ORDER_DELIVERED]: {
      color: '#52c41a',
      colorPreset: 'green',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_DELIVERED_FAILED]: {
      color: '#ff4d4f',
      colorPreset: 'red',
      text: STATUS_ORDER_VNAME[status]
    },

    // Mua eSIM
    [STATUS_ORDER.ORDER_BUY_ESIM_SUCCESS]: {
      color: '#52c41a',
      colorPreset: 'green',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_BUY_ESIM_FAILED]: {
      color: '#ff4d4f',
      colorPreset: 'red',
      text: STATUS_ORDER_VNAME[status]
    },

    // Refund
    [STATUS_ORDER.ORDER_REFUND_SUCCESS]: {
      color: '#52c41a',
      colorPreset: 'green',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_REFUND_FAILED]: {
      color: '#ff4d4f',
      colorPreset: 'red',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_REFUND_PROCESSING]: {
      color: '#fa8c16',
      colorPreset: 'gold',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_REFUND_PENDING]: {
      color: '#faad14',
      colorPreset: 'gold',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_REFUND_VERIFYING]: {
      color: '#13c2c2',
      colorPreset: 'cyan',
      text: STATUS_ORDER_VNAME[status]
    },
    [STATUS_ORDER.ORDER_REFUND_CANCEL]: {
      color: '#fa541c',
      colorPreset: 'volcano',
      text: STATUS_ORDER_VNAME[status]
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
          style={{ fontSize: '16px', padding: '2px 6px', margin: 0 }}
          bordered={true}
          color={renderStatusCommon?.color}
        >
          {renderStatusCommon?.text.toUpperCase()}
        </Tag>
      )

    case 'tag2':
      return (
        <Tag
          style={{
            fontSize: '16px',
            padding: '2px 6px',
            margin: 0
          }}
          bordered={false}
          color={renderStatusCommon?.colorPreset}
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

export default StatusOrder
