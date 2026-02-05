//node_modules
import { Flex, Typography } from 'antd'
import dayjs from 'dayjs'
import { use } from 'react'
//components
import { StatusOrder } from '@/components'
//hooks
//utils
//contexts
import { BreakPointContext, DataOrderContext } from '@/context'
//constants
import { FORMAT_DATE } from '@/constants'
//styles
const { Title, Text } = Typography
const DetailOrderHeader = () => {
  // -------------------------- VAR ---------------------------
  const { dataOrder: data } = use(DataOrderContext)
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={8}>
      <Flex vertical={isMobile} gap={8} className='w-full' justify='space-between'>
        <Title level={4} copyable={{ text: data?.code }}>
          Mã đơn hàng: {data?.code}
        </Title>
        <StatusOrder
          width={'fit-content'}
          status={data?.status as string}
          useColor
          upperCase
          variant={isMobile ? 'text' : 'tag2'}
        />
      </Flex>
      <Text>Ngày tạo: {dayjs(data?.createdAt).format(FORMAT_DATE)}</Text>
    </Flex>
  )
}

export default DetailOrderHeader
