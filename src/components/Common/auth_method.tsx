//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
//components
//hooks
//utils
//contexts
//constants
import { AUTH_METHOD } from '@/constants'
//styles
interface AuthMethodProp {
  variant: 'text' | 'tag'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
  width?: string | number
}
const { Text } = Typography
const AuthMethod = ({ variant, status, upperCase, useColor, fontSize = 16, width }: AuthMethodProp) => {
  // -------------------------- VAR ---------------------------
  const METHOD_VNAME: Record<string, string> = {
    [AUTH_METHOD.MANUAL]: 'Thủ công',
    [AUTH_METHOD.GOOGLE]: 'Google'
  }
  const mappingStatusCommon = {
    [AUTH_METHOD.MANUAL]: {
      color: useColor ? '#1677ff' : 'blue',
      text: METHOD_VNAME[status]
    },
    [AUTH_METHOD.GOOGLE]: {
      color: useColor ? '#13c2c2' : 'cyan',
      text: METHOD_VNAME[status]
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

export default AuthMethod
