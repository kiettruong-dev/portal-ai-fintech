//node_modules
import { Button, Form, Input, type FormProps } from 'antd'
import { use } from 'react'
//components
//hooks
import { useRefund } from '@/hooks'
//utils
//contexts
import { DataOrderContext } from '@/context'
//constants
import type { CreateRefundPaypal as CreateRefundPayload } from '@/types'
//styles
const { Item } = Form
const CreateRefundPaypal = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  const { dataOrder } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { mutationRefundPaypal } = useRefund()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onFinish: FormProps['onFinish'] = (values) => {
    const payload: CreateRefundPayload = {
      requestId: dataOrder?.requestId || '',
      reason: values.reason
    }
    mutationRefundPaypal.mutate(payload)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Form form={form} onFinish={onFinish}>
      <Item name='reason'>
        <Input.TextArea size='large' placeholder='Lý do hoàn tiền' rows={4} showCount maxLength={200}></Input.TextArea>
      </Item>
      <Item>
        <Button type='primary' size='large' className='w-full' htmlType='submit'>
          Xác Nhận Hoàn Tiền
        </Button>
      </Item>
    </Form>
  )
}

export default CreateRefundPaypal
