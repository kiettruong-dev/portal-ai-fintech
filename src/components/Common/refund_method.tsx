//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
//components
//hooks
//utils
//contexts
//constants
import { REFUND_METHOD, REFUND_METHOD_VNAME } from '@/constants'
//styles
interface RefundMethodProp {
  variant: 'text' | 'tag'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
  width?: string | number
}
const { Text } = Typography
const RefundMethod = ({ variant, status, upperCase, useColor, fontSize = 16, width }: RefundMethodProp) => {
  // -------------------------- VAR ---------------------------

  const mappingStatusCommon = {
    [REFUND_METHOD.PAYPAL_REFUND]: {
      color: useColor ? 'blue' : 'blue',
      text: REFUND_METHOD_VNAME[status]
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
          style={{ fontSize: '16px', padding: '2px 6px', margin: 0, width: width || '', textAlign: 'center' }}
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

export default RefundMethod
