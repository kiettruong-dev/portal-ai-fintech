//node_modules
import { Button, Col, Flex, Form, Input, InputNumber, Popconfirm, Row, Select, type FormProps } from 'antd'
import { useEffect, useState } from 'react'
// import { LuInfo } from 'react-icons/lu'
//components
import { RenderTypeToken } from '../Blockchain'
//hooks
import { useModal, useToken } from '@/hooks'
//utils
import { useChainName } from '@/utils'
//contexts
//constants
import { IS_NATIVE_VNAME, STATUS_COMMON } from '@/constants'
import { useTranslation } from 'react-i18next'
//styles

const { Item } = Form
const DetailTokenModal = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  // -------------------------- STATE -------------------------
  const [isEdit, setIsEdit] = useState(false)
  // -------------------------- HOOKS -------------------------
  const { t } = useTranslation()
  const { queryModal } = useModal()
  const { data } = queryModal
  const { mutationUpdate } = useToken()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleUpdate: FormProps['onFinish'] = (values: any) => {
    const { symbol, chainId, ...rest } = values
    const isNative = typeof rest.isNative === 'boolean' ? rest.isNative : rest.isNative !== 'ERC20' ? true : false
    mutationUpdate.mutate({
      id: data.id,
      payload: { ...rest, isNative: isNative }
    })
  }
  const handleUpdateStatus = () => {
    mutationUpdate.mutate({
      id: data.id,
      payload: {
        status: data.status.toUpperCase() === STATUS_COMMON.ACTIVE ? STATUS_COMMON.INACTIVE : STATUS_COMMON.ACTIVE
      }
    })
  }
  const handleCancel = () => {
    const dataFields = {
      ...data,
      chainId: useChainName(data.chainId),
      isNative: IS_NATIVE_VNAME[data.isNative]
    }
    form.setFieldsValue(dataFields)
    setIsEdit(false)
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    if (data) {
      const dataFields = {
        ...data,
        chainId: useChainName(data.chainId),
        isNative: IS_NATIVE_VNAME[data.isNative]
      }
      form.setFieldsValue(dataFields)
    }
  }, [data])
  // -------------------------- RENDER ------------------------

  const optionIsNative = [
    { label: <RenderTypeToken variant='text' status={'true'} upperCase={true} />, value: true },
    { label: <RenderTypeToken variant='text' status={'false'} upperCase={true} />, value: false }
  ]
  // -------------------------- MAIN --------------------------

  return (
    <Form form={form} layout='vertical' className='m-0' onFinish={handleUpdate}>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Item name='symbol' label='Symbol' rules={[{ required: true, message: t('validation.token.symbol') }]}>
            <Input readOnly={true} variant={'filled'} placeholder='Symbol' size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item name='chainId' label='Network' rules={[{ required: true, message: t('validation.token.network') }]}>
            <Input readOnly={true} variant={'filled'} placeholder='Symbol' size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='tokenAddress'
            label={t('token.address')}
            rules={[
              { required: true, message: t('validation.token.address') },
              { type: 'url', message: t('validation.token.format') }
            ]}
          >
            <Input
              readOnly={!isEdit}
              variant={!isEdit ? 'filled' : 'outlined'}
              placeholder={t('token.address')}
              size='large'
            ></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item name='decimal' label='Decimal' rules={[{ required: true, message: t('validation.token.decimal') }]}>
            <InputNumber
              readOnly={!isEdit}
              variant={!isEdit ? 'filled' : 'outlined'}
              min={0}
              max={18}
              placeholder='Decimal'
              size='large'
              className='w-full'
            />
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
              readOnly={!isEdit}
              variant={!isEdit ? 'filled' : 'outlined'}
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
              readOnly={!isEdit}
              variant={!isEdit ? 'filled' : 'outlined'}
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
          <Item name='rpc' label='RPC' rules={[{ required: true, message: t('validation.token.rpc') }]}>
            <Input readOnly={!isEdit} variant={!isEdit ? 'filled' : 'outlined'} placeholder='RPC' size='large'></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='paymentContract'
            label={t('token.paymentContract')}
            rules={[{ required: true, message: t('validation.token.paymentContract') }]}
          >
            <Input
              readOnly={!isEdit}
              variant={!isEdit ? 'filled' : 'outlined'}
              placeholder={t('token.paymentContract')}
              size='large'
            ></Input>
          </Item>
        </Col>
        <Col xs={24} md={12}>
          <Item
            name='isNative'
            label={t('token.type')}
            rules={[{ required: true, message: t('validation.token.type') }]}
          >
            {isEdit ? (
              <Select options={optionIsNative} size='large' placeholder={t('token.type')} />
            ) : (
              <Input
                readOnly={!isEdit}
                variant={!isEdit ? 'filled' : 'outlined'}
                placeholder={t('token.type')}
                size='large'
              ></Input>
            )}
          </Item>
        </Col>

        <Col xs={24} md={12}>
          {isEdit ? (
            <Item label={' '}>
              <Flex gap={16}>
                <Button onClick={handleCancel} danger size='large' className='w-full'>
                  {t('common.button.cancel')}
                </Button>
                <Button onClick={() => form.submit()} type='primary' size='large' className='w-full'>
                  {t('common.button.confirm')}
                </Button>
              </Flex>
            </Item>
          ) : (
            <Item label={' '}>
              <Flex gap={16}>
                <Popconfirm
                  cancelText={t('common.popConfirm.cancelText')}
                  okText={t('common.popConfirm.okText')}
                  title={`${t('common.popConfirm.title')} ${data.status.toUpperCase() === STATUS_COMMON.ACTIVE ? t('common.tooltip.status_inactive').toLowerCase() : t('common.tooltip.status_active').toLowerCase()}?`}
                  onConfirm={() => handleUpdateStatus()}
                >
                  <Button danger={data.status.toUpperCase() === STATUS_COMMON.ACTIVE} size='large' className='w-full'>
                    {data.status.toUpperCase() === STATUS_COMMON.ACTIVE
                      ? t('common.tooltip.status_inactive')
                      : t('common.tooltip.status_active')}
                  </Button>
                </Popconfirm>
                <Button onClick={() => setIsEdit(true)} type='primary' size='large' className='w-full'>
                  {t('common.button.edit')}
                </Button>
              </Flex>
            </Item>
          )}
        </Col>
      </Row>
    </Form>
  )
}

export default DetailTokenModal
