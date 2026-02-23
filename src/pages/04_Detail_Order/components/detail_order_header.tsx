//node_modules
import { Flex, Tooltip, Typography } from 'antd'
import dayjs from 'dayjs'
import { use } from 'react'
//components
import { StatusOrder } from '@/components'
//hooks
//utils
//contexts
import { BreakPointContext, DataOrderContext } from '@/context'
//constants
import { FORMAT_DATE, KEY_MODAL, STATUS_ORDER } from '@/constants'
import { RiRefund2Line } from 'react-icons/ri'
import { useModal } from '@/hooks'
//styles
const { Title, Text } = Typography
const DetailOrderHeader = () => {
  // -------------------------- VAR ---------------------------
  const { dataOrder: data } = use(DataOrderContext)
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleOpenModal } = useModal()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleAddRefund = () => {
    handleOpenModal({
      type: KEY_MODAL.CREATE_REFUND,
      title: 'Tạo lệnh hoàn tiền',
      open: true,
      propsModal: {
        width: 500
      },
      data: {
        method: data?.paymentMethod.name
      }
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={8}>
      <Flex vertical={isMobile} gap={8} className='w-full' justify='space-between'>
        <Title level={4} copyable={{ text: data?.code }}>
          Mã đơn hàng: {data?.code}
        </Title>
        <Flex align='center' gap={8}>
          <StatusOrder
            width={'fit-content'}
            status={data?.status as string}
            useColor
            upperCase
            variant={isMobile ? 'text' : 'tag2'}
          />
          {data?.status === STATUS_ORDER.ORDER_BUY_ESIM_FAILED && (
            <Tooltip title='Tạo lệnh hoàn tiền'>
              <RiRefund2Line size={24} color='#722ed1' style={{ cursor: 'pointer' }} onClick={handleAddRefund} />
            </Tooltip>
          )}
        </Flex>
      </Flex>
      <Text>Ngày tạo: {dayjs(data?.createdAt).format(FORMAT_DATE)}</Text>
    </Flex>
  )
}

export default DetailOrderHeader
