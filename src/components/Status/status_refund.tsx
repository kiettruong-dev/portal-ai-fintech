//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
// import { useTranslation } from 'react-i18next'
//components
//hooks
//utils
//contexts
//constants
import { STATUS_REFUND, STATUS_REFUND_VN } from '@/constants'
//styles
interface StatusRefundProp {
  variant: 'text' | 'tag' | 'tag2'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
  width?: string | number
}
const { Text } = Typography
const StatusRefund = ({ variant, status, upperCase, useColor, fontSize = 16, width = '100%' }: StatusRefundProp) => {
  // -------------------------- VAR ---------------------------
  const mappingStatusRefund = {
    [STATUS_REFUND.ORDER_CANCEL]: {
      color: '#fa8c16',
      colorPreset: 'gold',
      text: STATUS_REFUND_VN[status]
    },
    [STATUS_REFUND.ORDER_FAILED]: {
      color: '#ff4d4f',
      colorPreset: 'red',
      text: STATUS_REFUND_VN[status]
    },
    [STATUS_REFUND.ORDER_VERIFYING]: {
      color: '#722ed1',
      colorPreset: 'purple',
      text: STATUS_REFUND_VN[status]
    },
    [STATUS_REFUND.ORDER_PROCESSING]: {
      color: '#13c2c2',
      colorPreset: 'cyan',
      text: STATUS_REFUND_VN[status]
    },
    [STATUS_REFUND.ORDER_PENDING]: {
      color: '#1677ff',
      colorPreset: 'blue',
      text: STATUS_REFUND_VN[status]
    },
    [STATUS_REFUND.ORDER_SUCCESS]: {
      color: '#52c41a',
      colorPreset: 'green',
      text: STATUS_REFUND_VN[status]
    }
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const renderStatusRefund = useMemo(() => {
    if (!status) return null
    return mappingStatusRefund[status]
  }, [mappingStatusRefund, status])
  // -------------------------- MAIN --------------------------
  switch (variant) {
    case 'tag':
      return (
        <Tag
          style={{ fontSize: '16px', padding: '2px 6px', margin: 0 }}
          bordered={true}
          color={renderStatusRefund?.color}
        >
          {renderStatusRefund?.text.toUpperCase()}
        </Tag>
      )

    case 'tag2':
      return (
        <Tag
          style={{
            fontSize: '16px',
            padding: '2px 6px',
            margin: 0,
            textAlign: 'center',
            width: width
          }}
          bordered={false}
          color={renderStatusRefund?.colorPreset}
        >
          {renderStatusRefund?.text.toUpperCase()}
        </Tag>
      )

    case 'text':
      return (
        <Text
          style={{
            textTransform: upperCase ? 'uppercase' : 'none',
            color: useColor ? renderStatusRefund?.color : '',
            fontSize: `${fontSize}px`
          }}
        >
          {renderStatusRefund?.text}
        </Text>
      )

    default:
      break
  }
}

export default StatusRefund
