//node_modules
import { Switch, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import { IoIosCheckmarkCircleOutline } from 'react-icons/io'
import { FaRegCircleXmark } from 'react-icons/fa6'
//components
//hooks
//utils
//contexts
//constants
import { STATUS_CUSTOMER } from '@/constants'

//styles
interface StatusCustomerProp {
  variant: 'text' | 'tag' | 'switch' | 'icon'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
  checkedChildren?: string
  unCheckedChildren?: string
}
const { Text } = Typography
const StatusCustomer = ({
  variant,
  status,
  upperCase,
  useColor,
  fontSize = 16,
  checkedChildren = 'Bật',
  unCheckedChildren = 'Tắt'
}: StatusCustomerProp) => {
  // -------------------------- VAR ---------------------------
  const STATUS_VNAME: Record<string, string> = {
    [STATUS_CUSTOMER.ACTIVE]: 'Đang hoạt động',
    [STATUS_CUSTOMER.INACTIVE]: 'Không hoạt động',
    [STATUS_CUSTOMER.PENDING]: 'Đang chờ xác minh'
  }
  const mappingStatusCustomer = {
    [STATUS_CUSTOMER.ACTIVE]: {
      color: useColor ? '#52c41a' : '#ecffda',
      text: STATUS_VNAME[status],
      textColor: '#389e0d'
    },
    [STATUS_CUSTOMER.INACTIVE]: {
      color: useColor ? '#ff4d4f' : '#ffccc7',
      text: STATUS_VNAME[status],
      textColor: '#cf1322'
    },
    [STATUS_CUSTOMER.PENDING]: {
      color: useColor ? '#faad14' : '#fff7e6',
      text: STATUS_VNAME[status],
      textColor: '#faad14'
    }
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const renderStatusCustomer = useMemo(() => {
    if (!status) return null
    return mappingStatusCustomer[status]
  }, [mappingStatusCustomer, status])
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
            color: renderStatusCustomer?.textColor
          }}
          bordered={false}
          color={renderStatusCustomer?.color}
        >
          {renderStatusCustomer?.text.toUpperCase()}
        </Tag>
      )

    case 'text':
      return (
        <Text
          style={{
            textTransform: upperCase ? 'uppercase' : 'none',
            color: useColor ? renderStatusCustomer?.color : '',
            fontSize: `${fontSize}px`
          }}
        >
          {renderStatusCustomer?.text}
        </Text>
      )
    case 'switch':
      return (
        <Switch
          style={{
            backgroundColor:
              status === STATUS_CUSTOMER.ACTIVE ? `${renderStatusCustomer?.color}` : `${renderStatusCustomer?.color}`
          }}
          checked={status === STATUS_CUSTOMER.ACTIVE}
          checkedChildren={checkedChildren}
          unCheckedChildren={unCheckedChildren}
        />
      )
    case 'icon':
      return status === STATUS_CUSTOMER.ACTIVE ? (
        <IoIosCheckmarkCircleOutline color='green' size={22} />
      ) : (
        <FaRegCircleXmark color='red' size={22} />
      )
    default:
      break
  }
}

export default StatusCustomer
