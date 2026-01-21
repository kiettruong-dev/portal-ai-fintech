//node_modules
import { Button, Col, Flex, Form, InputNumber, Row, Select, type FormProps } from 'antd'
import { useTranslation } from 'react-i18next'
//components
//hooks
//utils
//contexts
//constants
import { currencies } from '@/constants'
import { GateWay, PaymentMethod } from '@/constants/payment_config'
import { useModal, usePaymentConfig } from '@/hooks'

//styles
const { Item } = Form
const AddPaymentConfig = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { t } = useTranslation()
  const { mutationCreate } = usePaymentConfig()
  const { handleCloseModal } = useModal()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleCancel = () => {
    form.resetFields()
    handleCloseModal()
  }
  const onFinish: FormProps['onFinish'] = async (values) => {
    mutationCreate.mutate(values)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const optionGateway = Object.values(GateWay).map((item) => {
    return {
      label: item.toUpperCase(),
      value: item.toUpperCase()
    }
  })
  const optionMethod = Object.values(PaymentMethod).map((item) => {
    return {
      label: item.toUpperCase(),
      value: item
    }
  })
  const optionCurrency = currencies.map((item) => {
    return {
      label: item.currency,
      value: item.currency
    }
  })
  // -------------------------- MAIN --------------------------

  return (
    <Form layout='vertical' form={form} onFinish={onFinish}>
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Item
            name='gateway'
            label='Cổng thanh toán'
            rules={[
              {
                required: true,
                message: 'Vui lòng chọn cổng thanh toán'
              }
            ]}
          >
            <Select showSearch options={optionGateway} size='large' placeholder='Cổng thanh toán'></Select>
          </Item>
        </Col>
        <Col span={12}>
          <Item
            name='method'
            label='Phương thức thanh toán'
            rules={[
              {
                required: true,
                message: 'Vui lòng chọn phuong thức thanh toán'
              }
            ]}
          >
            <Select showSearch options={optionMethod} size='large' placeholder='Phương thức thanh toán'></Select>
          </Item>
        </Col>
        <Col span={12}>
          <Item
            name='currency'
            label='Loại tiền'
            rules={[
              {
                required: true,
                message: 'Vui lòng chọn loại tiền'
              }
            ]}
          >
            <Select showSearch options={optionCurrency} size='large' placeholder='Loại tiền'></Select>
          </Item>
        </Col>
        <Col span={12}>
          <Item
            name='feePercent'
            label='Phí (%)'
            rules={[
              {
                required: true,
                message: 'Vui lòng nhập phí (%)'
              }
            ]}
          >
            <InputNumber
              size='large'
              placeholder='Nhập phần trăm phí'
              className='w-full'
              min={0}
              max={100}
              step={0.1}
              addonAfter='%'
            />
          </Item>
        </Col>
        <Col span={12}>
          <Item
            name='minFee'
            label='Mức phí tối thiểu'
            rules={[
              { required: true, message: 'Vui lòng nhập số lượng nạp tối thiểu' },
              {
                validator: (_, value) =>
                  value < 0 ? Promise.reject('Mức phí tối thiểu không được âm') : Promise.resolve()
              }
            ]}
          >
            <InputNumber<number>
              className='w-full'
              controls={false}
              min={0}
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, ''))}
              size='large'
              placeholder='Nhập mức phí tối thiểu'
            />
          </Item>
        </Col>
        <Col span={12}>
          <Item
            name='maxFee'
            label='Mức phí tối đa'
            dependencies={['minFee']}
            rules={[
              { required: true, message: 'Vui lòng nhập mức phí tối đa' },
              {
                validator: (_, value) => {
                  const minFee = form.getFieldValue('minFee')

                  if (value < 0) {
                    return Promise.reject('Mức phí tối đa không được âm')
                  }
                  if (typeof minFee === 'number' && value <= minFee) {
                    return Promise.reject('Mức phí tối đa phải lớn hơn mức phí tối thiểu')
                  }
                  return Promise.resolve()
                }
              }
            ]}
          >
            <InputNumber<number>
              className='w-full'
              controls={false}
              min={0}
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, ''))}
              size='large'
              placeholder='Nhập mức phí tối đa'
            />
          </Item>
        </Col>
        <Col span={24}>
          <Item>
            <Flex justify='space-between' align='center' gap={16}>
              <Button onClick={handleCancel} danger size='large' className='w-full'>
                {t('common.button.cancel')}
              </Button>
              <Button htmlType='submit' type='primary' size='large' className='w-full'>
                {t('common.button.add')}
              </Button>
            </Flex>
          </Item>
        </Col>
      </Row>
    </Form>
  )
}

export default AddPaymentConfig
