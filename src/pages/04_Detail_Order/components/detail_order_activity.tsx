//node_modules
import { Spin, Steps, Tooltip } from 'antd'
import Text from 'antd/es/typography/Text'
import { MdOutlineEmail, MdOutlinePayments, MdOutlineSimCard } from 'react-icons/md'
import { AiOutlineFileDone } from 'react-icons/ai'
import { useQuery } from '@tanstack/react-query'
//components
//hooks
import { useOrder } from '@/hooks'
//utils
//contexts
//constants
import { DEFAULT_NULL, FORMAT_DATE, STATUS_ORDER } from '@/constants'
import type { HistoryStatusOrder } from '@/types'
//styles
import { Wrapper } from '../styled'
import dayjs from 'dayjs'
import Title from 'antd/es/typography/Title'
import { RiRefund2Line } from 'react-icons/ri'

const DetailOrderActivity = () => {
  // -------------------------- VAR ---------------------------

  const STEPS_ORDER = [
    {
      key: 'CREATED',
      title: 'Tạo đơn hàng',
      statusesSuccess: [STATUS_ORDER.ORDER_PENDING_PAYMENT],
      statusesFailed: [],
      statusesProgress: [],
      icons: <AiOutlineFileDone />
    },

    {
      key: 'PAYMENT',
      title: 'Thanh toán',
      statusesSuccess: [STATUS_ORDER.ORDER_PAYMENT_SUCCESS],
      statusesFailed: [STATUS_ORDER.ORDER_FAILED_PAYMENT, STATUS_ORDER.ORDER_EXPIRED_PAYMENT],
      statusesProgress: [STATUS_ORDER.ORDER_VERIFYING_PAYMENT, STATUS_ORDER.ORDER_PENDING_PAYMENT],
      icons: <MdOutlinePayments />
    },
    {
      key: 'BUY_ESIM',
      title: 'Mua eSIM',
      statusesSuccess: [STATUS_ORDER.ORDER_BUY_ESIM_SUCCESS],
      statusesFailed: [STATUS_ORDER.ORDER_BUY_ESIM_FAILED],
      statusesProgress: [],
      icons: <MdOutlineSimCard />
    },
    {
      key: 'COMPLETED',
      title: 'Gửi eSIM',
      statusesSuccess: [STATUS_ORDER.ORDER_DELIVERED],
      statusesFailed: [STATUS_ORDER.ORDER_DELIVERED_FAILED],
      statusesProgress: [],
      icons: <MdOutlineEmail />
    },
    {
      key: 'REFUND',
      title: 'Hoàn tiền',
      statusesSuccess: [STATUS_ORDER.ORDER_REFUND_SUCCESS],
      statusesFailed: [STATUS_ORDER.ORDER_REFUND_FAILED],
      statusesProgress: [STATUS_ORDER.ORDER_REFUND_PROCESSING],
      icons: <RiRefund2Line />
    }
  ]
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery } = useOrder()
  const queryData = useQuery(todoQuery.historyStatusOrder())
  const data = queryData.data?.data as HistoryStatusOrder[]

  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleStatusSteps = (
    currentStatus: string | undefined,
    histories: HistoryStatusOrder[],
    step: (typeof STEPS_ORDER)[number]
  ) => {
    if (!currentStatus) return 'wait'
    if (
      (step.statusesSuccess && step.statusesSuccess.includes(currentStatus)) ||
      histories.some((history) => {
        return step.statusesSuccess && step.statusesSuccess.includes(history.toStatus)
      })
    ) {
      return 'finish'
    }
    if (
      (step.statusesFailed && step.statusesFailed.includes(currentStatus)) ||
      histories.some((history) => step.statusesFailed.includes(history.toStatus))
    ) {
      return 'error'
    }
    if (step.statusesProgress && step.statusesProgress.includes(currentStatus)) {
      return 'process'
    }
    return 'wait'
  }
  const getDataHistoriesMatchStep = (historiesData: HistoryStatusOrder[], STEPS: (typeof STEPS_ORDER)[number]) => {
    const allStatus = [...STEPS.statusesSuccess, ...STEPS.statusesFailed, ...STEPS.statusesProgress]

    const matchStatus = historiesData
      .filter((history) => allStatus.includes(history.toStatus))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    if (!matchStatus[0]) {
      return {
        createdAt: undefined,
        note: undefined
      }
    }
    return {
      createdAt: matchStatus[0].createdAt,
      note: matchStatus[0].note
    }
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const currentStep = data && data.length > 0 ? data[data.length - 1].toStatus : undefined
  const itemStatusOrder = STEPS_ORDER?.map((item) => {
    const meta = getDataHistoriesMatchStep(data || [], item)
    return {
      title: item.title,
      status: handleStatusSteps(currentStep, data || [], item) as 'wait' | 'process' | 'finish' | 'error',
      icon: handleStatusSteps(currentStep, data || [], item) === 'process' ? <Spin /> : item.icons,
      description: (
        <Tooltip title={meta.note}>
          <Text type='secondary'>{meta.createdAt ? dayjs(meta.createdAt).format(FORMAT_DATE) : DEFAULT_NULL}</Text>
        </Tooltip>
      )
    }
  })

  // -------------------------- MAIN --------------------------

  return (
    <Wrapper gap={16}>
      <Title level={4}>Hoạt động đơn hàng</Title>
      <Steps direction='vertical' items={itemStatusOrder || []} />
    </Wrapper>
  )
}

export default DetailOrderActivity
