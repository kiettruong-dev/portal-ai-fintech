//node_modules
import { Button, Col, Flex, Form, Input, InputNumber, Row, Select, type FormProps } from 'antd'
// import { LuInfo } from 'react-icons/lu'
import { useTranslation } from 'react-i18next'
//components
import { RenderTypeToken } from '@/components'
//hooks
import { useModal, useToken } from '@/hooks'
//utils
//contexts
//constants
import { chains } from '@/constants'
//styles
const { Item } = Form
const AddTokenModal = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { handleCloseModal } = useModal()
  const { t } = useTranslation()
  const { mutationCreate } = useToken()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleCancel = () => {
    form.resetFields()
    handleCloseModal()
  }
  const handleCreateToken: FormProps['onFinish'] = async (values) => {
    mutationCreate.mutate(values)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const optionNetwork = chains.map((item) => {
    return {
      label: item.name,
      value: item.chainId
    }
  })
  const optionIsNative = [
    { label: <RenderTypeToken variant='text' status={'true'} upperCase={true} />, value: true },
    { label: <RenderTypeToken variant='text' status={'false'} upperCase={true} />, value: false }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Form form={form} layout='vertical' className='m-0' onFinish={handleCreateToken}>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Item name='symbol' label='Symbol' rules={[{ required: true, message: t('validation.token.symbol') }]}>
            <Input placeholder='Symbol' size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item name='chainId' label='Network' rules={[{ required: true, message: t('validation.token.network') }]}>
            <Select
              filterOption={(input, option) => (option?.label as string).toLowerCase().includes(input.toLowerCase())}
              showSearch
              options={optionNetwork}
              size='large'
              placeholder='network'
            />
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='tokenAddress'
            label={t('token.address')}
            rules={[{ required: true, message: t('validation.token.address') }]}
          >
            <Input placeholder={t('token.address')} size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item name='decimal' label='Decimal' rules={[{ required: true, message: t('validation.token.decimal') }]}>
            <InputNumber min={0} max={18} placeholder='Decimal' size='large' className='w-full' />
          </Item>
        </Col>

        {/* Turn off exchange rate
         <Col xs={24} md={12}>
          <Item
            name='minExchangeRate'
            label={
              <Tooltip title={t('token.exchangeRate.minViolation')}>
                <Flex align='center' gap={3}>
                  <span>{t('token.exchangeRate.minimum')} (VNĐ)</span>
                  <LuInfo size={14} />
                </Flex>
              </Tooltip>
            }
            rules={[{ required: true, message: t('validation.token.exchangeRate_minimum') }]}
          >
            <InputNumber<number>
              controls={false}
              min={1}
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, ''))}
              size='large'
              placeholder={t('token.exchangeRate.minimum')}
              className='w-full'
            />
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='maxExchangeRate'
            label={
              <Tooltip title={t('token.exchangeRate.maxViolation')}>
                <Flex align='center' gap={3}>
                  <span>{t('token.exchangeRate.maximum')} (VNĐ)</span>
                  <LuInfo size={14} />
                </Flex>
              </Tooltip>
            }
            rules={[{ required: true, message: t('validation.token.exchangeRate_maximum') }]}
          >
            <InputNumber<number>
              controls={false}
              min={1}
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, ''))}
              size='large'
              placeholder={t('token.exchangeRate.maximum')}
              className='w-full'
            />
          </Item>
        </Col> */}

        <Col xs={24} md={12}>
          <Item
            name='rpc'
            label='RPC'
            rules={[
              { required: true, message: t('validation.token.rpc') },
              { type: 'url', message: t('validation.token.format') }
            ]}
          >
            <Input placeholder='RPC' size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='paymentContract'
            label={t('token.paymentContract')}
            rules={[{ required: true, message: t('validation.token.paymentContract') }]}
          >
            <Input placeholder={t('token.paymentContract')} size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='isNative'
            label={t('token.type')}
            rules={[{ required: true, message: t('validation.token.type') }]}
          >
            <Select options={optionIsNative} size='large' placeholder={t('token.type')} />
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item label={' '}>
            <Flex gap={16}>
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

export default AddTokenModal
