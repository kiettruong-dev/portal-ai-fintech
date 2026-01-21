//node_modules
//components
//hooks
//utils
//contexts
//constants

import { Button, Form, Input, Select, type FormProps } from 'antd'
import { useRefund } from '@/hooks/useRefund'
import { useQuery } from '@tanstack/react-query'
import { ACCOUNT_TYPE, ACCOUNT_TYPE_VNAME } from '@/constants'
import type { CreateRefund as CreateRefundPayload } from '@/types'
import { use } from 'react'
import { DataOrderContext } from '@/context'

//styles
const { Item } = Form
const CreateRefundGPay = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  const { dataOrder } = use(DataOrderContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery, mutationRefundGPay } = useRefund()
  const queryData = useQuery(todoQuery.listBanks())
  const data = queryData.data?.data
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onFinish: FormProps['onFinish'] = (values) => {
    const payload: CreateRefundPayload = {
      requestId: dataOrder?.requestId || '',
      transferInfo: {
        accountName: values.accountName,
        bankCode: values.bankCode,
        accountNumber: values.accountNumber,
        accountType: values.accountType
      },
      reason: values.reason
    }
    mutationRefundGPay.mutate(payload)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const optionBanks = data?.map((item: any) => ({ value: item.code, label: `${item.name} (${item.code})` }))
  const optionType = Object.values(ACCOUNT_TYPE).map((item) => {
    return {
      label: ACCOUNT_TYPE_VNAME[item],
      value: item
    }
  })
  // -------------------------- MAIN --------------------------

  return (
    <Form form={form} onFinish={onFinish}>
      <Item name='bankCode' rules={[{ required: true, message: 'Vui lòng chọn ngân hàng thụ hưởng' }]}>
        <Select size='large' placeholder='Ngân hàng thụ hưởng' options={optionBanks} showSearch></Select>
      </Item>
      <Item name='accountType'>
        <Select size='large' placeholder='Loại tài khoản' options={optionType} showSearch></Select>
      </Item>
      <Item
        name='accountNumber'
        rules={[
          { required: true, message: 'Vui lòng nhập số tài khoản thụ hưởng' },
          { pattern: /^[0-9]+$/, message: 'Chỉ được nhập số 0-9' }
        ]}
      >
        <Input className='w-full' size='large' placeholder='Số tài khoản thụ hưởng' />
      </Item>
      <Item
        name='accountName'
        rules={[
          { required: true, message: 'Vui lòng nhập tên chủ tài khoản' },
          {
            validator: (_, value) => {
              if (!value) return Promise.resolve()
              const regex = /^[A-Z\s]+$/
              if (!regex.test(value)) {
                return Promise.reject('Tên chủ tài khoản phải là CHỮ IN HOA và không dấu')
              }
              return Promise.resolve()
            }
          }
        ]}
      >
        <Input size='large' placeholder='Tên chủ tài khoản' />
      </Item>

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

export default CreateRefundGPay
