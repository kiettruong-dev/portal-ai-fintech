//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
//components
//hooks
//utils
//contexts
//constants
import { IS_NATIVE, IS_NATIVE_VNAME } from '@/constants'
//styles
interface RenderTypeTokenProp {
  variant: 'text' | 'tag'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
}
const { Text } = Typography
const RenderTypeToken = ({ variant, status, upperCase, useColor, fontSize = 16 }: RenderTypeTokenProp) => {
  // -------------------------- VAR ---------------------------

  const mappingTypeToken = {
    [IS_NATIVE.TRUE]: {
      color: useColor ? '#1668dc' : '#1668dc',
      text: IS_NATIVE_VNAME[status]
    },
    [IS_NATIVE.FALSE]: {
      color: useColor ? '#13a8a8' : '#13a8a8',
      text: IS_NATIVE_VNAME[status]
    }
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const renderTypeToken = useMemo(() => {
    if (!status) return null
    return mappingTypeToken[status]
  }, [mappingTypeToken, status])
  // -------------------------- MAIN --------------------------

  return variant === 'tag' ? (
    <Tag
      style={{ fontSize: '16px', padding: '2px 6px', margin: 0, width: '80px', textAlign: 'center' }}
      bordered={true}
      color={renderTypeToken?.color}
    >
      {renderTypeToken?.text.toUpperCase()}
    </Tag>
  ) : (
    <Text
      style={{
        textTransform: upperCase ? 'uppercase' : 'none',
        color: useColor ? renderTypeToken?.color : '',
        fontSize: `${fontSize}px`
      }}
    >
      {renderTypeToken?.text}
    </Text>
  )
}

export default RenderTypeToken
