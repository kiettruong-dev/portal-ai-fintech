//node_modules
import { Switch, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
//components
//hooks
//utils
//contexts
//constants
import { STATUS_COMMON } from '@/constants'
import { IoIosCheckmarkCircleOutline } from 'react-icons/io'
import { FaRegCircleXmark } from 'react-icons/fa6'
//styles
interface StatusCommonProp {
  variant: 'text' | 'tag' | 'switch' | 'icon'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
  checkedChildren?: string
  unCheckedChildren?: string
}
const { Text } = Typography
const StatusCommon = ({
  variant,
  status,
  upperCase,
  useColor,
  fontSize = 16,
  checkedChildren = 'Bật',
  unCheckedChildren = 'Tắt'
}: StatusCommonProp) => {
  // -------------------------- VAR ---------------------------
  const { t } = useTranslation()
  const STATUS_TOKEN_VNAME: Record<string, string> = {
    [STATUS_COMMON.ACTIVE]: t('common.status_active'),
    [STATUS_COMMON.INACTIVE]: t('common.status_inactive')
  }
  const mappingStatusCommon = {
    [STATUS_COMMON.ACTIVE]: {
      color: useColor ? '#52c41a' : 'success',
      text: STATUS_TOKEN_VNAME[status]
    },
    [STATUS_COMMON.INACTIVE]: {
      color: useColor ? '#ff4d4f' : 'error',
      text: STATUS_TOKEN_VNAME[status]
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
    case 'switch':
      return (
        <Switch
          style={{
            backgroundColor:
              status === STATUS_COMMON.ACTIVE ? `${renderStatusCommon?.color}` : `${renderStatusCommon?.color}`
          }}
          checked={status === STATUS_COMMON.ACTIVE}
          checkedChildren={checkedChildren}
          unCheckedChildren={unCheckedChildren}
        />
      )
    case 'icon':
      return status === STATUS_COMMON.ACTIVE ? (
        <IoIosCheckmarkCircleOutline color='green' size={22} />
      ) : (
        <FaRegCircleXmark color='red' size={22} />
      )
    default:
      break
  }

  // return variant === 'tag' ? (
  //   <Tag style={{ fontSize: '16px', padding: '2px 6px', margin: 0 }} bordered={true} color={renderStatusCommon?.color}>
  //     {renderStatusCommon?.text.toUpperCase()}
  //   </Tag>
  // ) : (
  //   <Text
  //     style={{
  //       textTransform: upperCase ? 'uppercase' : 'none',
  //       color: useColor ? renderStatusCommon?.color : '',
  //       fontSize: `${fontSize}px`
  //     }}
  //   >
  //     {renderStatusCommon?.text}
  //   </Text>
  // )
}

export default StatusCommon
