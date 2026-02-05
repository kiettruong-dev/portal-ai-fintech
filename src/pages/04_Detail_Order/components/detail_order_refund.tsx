//node_modules
import { use } from 'react'
import { Button, Typography } from 'antd'
//components
//hooks
import { useModal } from '@/hooks'
//utils
//contexts
import { DataOrderContext } from '@/context'

//constants
import { Wrapper } from '../styled'
import { KEY_MODAL } from '@/constants'
//styles
const { Title } = Typography
const DetailOrderRefund = () => {
  // -------------------------- VAR ---------------------------
  const { dataOrder } = use(DataOrderContext)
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
        method: dataOrder?.paymentMethod.name
      }
    })
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------

  // -------------------------- MAIN --------------------------

  return (
    <Wrapper gap={16}>
      <Title level={4}>Hoàn tiền</Title>
      <Button onClick={handleAddRefund} type='primary' size='large'>
        Tạo Lệnh Hoàn Tiền
      </Button>
    </Wrapper>
  )
}

export default DetailOrderRefund
