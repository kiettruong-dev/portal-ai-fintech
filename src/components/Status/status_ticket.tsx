//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
//components
//hooks
//utils
//contexts
//constants
import { STATUS_TICKET, STATUS_TICKET_VN } from '@/constants'
//styles
interface StatusTicketProp {
  variant: 'text' | 'tag' | 'tag2'
  status: string
  upperCase?: boolean
  useColor?: boolean
  fontSize?: number
}
const { Text } = Typography
const StatusTicket = ({ variant, status, upperCase, useColor, fontSize = 16 }: StatusTicketProp) => {
  // -------------------------- VAR ---------------------------
  const mappingStatusRefund = {
    [STATUS_TICKET.NEW]: {
      color: '#fa8c16',
      colorPreset: 'gold',
      text: STATUS_TICKET_VN[status]
    },
    [STATUS_TICKET.CLOSED]: {
      color: '#8c8c8c',
      colorPreset: 'gray',
      text: STATUS_TICKET_VN[status]
    },
    [STATUS_TICKET.PROCESSING]: {
      color: '#1677ff',
      colorPreset: 'blue',
      text: STATUS_TICKET_VN[status]
    },
    [STATUS_TICKET.RESOLVED]: {
      color: '#52c41a',
      colorPreset: 'green',
      text: STATUS_TICKET_VN[status]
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
            margin: 0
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

export default StatusTicket
