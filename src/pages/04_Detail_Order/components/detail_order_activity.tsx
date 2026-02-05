//node_modules
//components
//hooks
//utils
//contexts
//constants

import { Spin, Steps } from 'antd'
import { Wrapper } from '../styled'
import { CiMail } from 'react-icons/ci'
import { AiOutlineUser, AiOutlineSolution, AiOutlineSmile, AiOutlineFileDone } from 'react-icons/ai'
import { useOrder } from '@/hooks'
import { useQuery } from '@tanstack/react-query'
import { STATUS_ORDER, STATUS_ORDER_VNAME } from '@/constants'
import type { HistoryStatusOrder } from '@/types'
import { MdOutlineEmail, MdOutlinePayments, MdOutlineSimCard } from 'react-icons/md'
//styles

const DetailOrderActivity = () => {
  // -------------------------- VAR ---------------------------

  const STEPS_ORDER = [
    {
      key: 'CREATED',
      title: 'Tạo đơn hàng',
      statusesSuccess: [STATUS_ORDER.ORDER_PENDING_PAYMENT],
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
      icons: <MdOutlineSimCard />
    },
    {
      key: 'COMPLETED',
      title: 'Gửi eSIM',
      statusesSuccess: [STATUS_ORDER.ORDER_DELIVERED],
      statusesFailed: [STATUS_ORDER.ORDER_DELIVERED_FAILED],
      icons: <MdOutlineEmail />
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
    if (step.statusesFailed && step.statusesFailed.includes(currentStatus)) {
      return 'error'
    }
    if (step.statusesProgress && step.statusesProgress.includes(currentStatus)) {
      return 'process'
    }
    return 'wait'
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const currentStep = data && data.length > 0 ? data[data.length - 1].toStatus : undefined
  const itemStatusOrder = STEPS_ORDER?.map((item) => {
    return {
      title: item.title,
      status: handleStatusSteps(currentStep, data || [], item) as 'wait' | 'process' | 'finish' | 'error',
      icon: handleStatusSteps(currentStep, data || [], item) === 'process' ? <Spin /> : item.icons
    }
  })

  // -------------------------- MAIN --------------------------

  return (
    <Wrapper>
      <Steps direction='vertical' items={itemStatusOrder || []} />
    </Wrapper>
  )
}

export default DetailOrderActivity
