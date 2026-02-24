//node_modules
import {
  Button,
  Col,
  Divider,
  Flex,
  Form,
  InputNumber,
  Popconfirm,
  Row,
  Select,
  Typography,
  type FormProps
} from 'antd'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
//components
import { StatusCommon } from '../Status'
//hooks
import { useModal, usePaymentConfig } from '@/hooks'
//utils
import { formatMoney } from '@/utils'
//contexts
//constants
import { currencies, FORMAT_DATE, STATUS_COMMON } from '@/constants'
import { GateWay, PaymentMethod } from '@/constants/payment_config'
//styles
const { Item } = Form
const { Text } = Typography
const DetailPaymentConfig = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  // -------------------------- STATE -------------------------
  const [isEdit, setIsEdit] = useState(false)
  // -------------------------- HOOKS -------------------------
  const { mutationUpdate } = usePaymentConfig()
  const { queryModal } = useModal()
  const { data } = queryModal
  const { t } = useTranslation()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleUpdate: FormProps['onFinish'] = (values) => {
    const { name, ...rest } = values
    const dataPayload = {
      ...rest,
      gateway: values.name
    }
    mutationUpdate.mutate({
      id: data.id,
      payload: dataPayload
    })
  }
  const handleUpdateStatus = (variant: 'status' | 'statusFee') => {
    const isStatusFee = variant === 'statusFee'
    const key = isStatusFee ? 'isFeeActive' : 'status'
    const currentValue = data[key]?.toUpperCase?.()

    if (!currentValue) return

    const updatedValue = currentValue === STATUS_COMMON.ACTIVE ? STATUS_COMMON.INACTIVE : STATUS_COMMON.ACTIVE

    mutationUpdate.mutate({
      id: data.id,
      payload: {
        [key]: updatedValue
      }
    })
  }

  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    if (data) {
      form.setFieldsValue(data)
    }
  }, [data])
  // -------------------------- RENDER ------------------------
  const optionGateway = Object.values(GateWay).map((item) => {
    return {
      label: item.toUpperCase(),
      value: item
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

  return isEdit ? (
    <Form layout='vertical' form={form} className='m-0' onFinish={handleUpdate}>
      <Row gutter={[8, 0]}>
        <Col xs={24} lg={24}>
          <Item
            name='name'
            label='Cổng thanh toán'
            rules={[
              {
                required: true,
                message: 'Vui lòng chọn cổng thanh toán'
              }
            ]}
          >
            <Select disabled showSearch options={optionGateway} size='large' placeholder='Cổng thanh toán'></Select>
          </Item>
        </Col>
        <Col xs={24} lg={24}>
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
            <Select
              disabled
              showSearch
              options={optionMethod}
              size='large'
              placeholder='Phương thức thanh toán'
            ></Select>
          </Item>
        </Col>
        <Col xs={24} lg={24}>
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
            <Select disabled showSearch options={optionCurrency} size='large' placeholder='Loại tiền'></Select>
          </Item>
        </Col>
        <Col xs={24} lg={24}>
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
              suffix='%'
            />
          </Item>
        </Col>
        <Col xs={24} lg={24}>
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
        <Col xs={24} lg={24}>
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
        <Col xs={24} lg={24}>
          <Item>
            <Flex justify='space-between' align='center'>
              <Text>Trạng thái </Text>
              <Popconfirm
                cancelText={t('common.popConfirm.cancelText')}
                okText={t('common.popConfirm.okText')}
                title={`${t('common.popConfirm.title')} ${data.status.toUpperCase() === STATUS_COMMON.ACTIVE ? t('common.tooltip.status_inactive').toLowerCase() : t('common.tooltip.status_active').toLowerCase()}?`}
                placement='top'
                onConfirm={() => handleUpdateStatus('status')}
              >
                <div>
                  <StatusCommon useColor status={data.status.toUpperCase()} variant='switch' />
                </div>
              </Popconfirm>
            </Flex>
          </Item>
        </Col>
        <Col xs={24} lg={24}>
          <Item>
            <Flex justify='space-between' align='center'>
              <Text>Trạng thái thu phí</Text>
              <Popconfirm
                cancelText={t('common.popConfirm.cancelText')}
                okText={t('common.popConfirm.okText')}
                title={`${t('common.popConfirm.title')} ${data.status.toUpperCase() === STATUS_COMMON.ACTIVE ? t('common.tooltip.status_inactive').toLowerCase() : t('common.tooltip.status_active').toLowerCase()}?`}
                placement='top'
                onConfirm={() => handleUpdateStatus('statusFee')}
              >
                <div>
                  <StatusCommon
                    useColor
                    status={data.isFeeActive.toUpperCase()}
                    variant='switch'
                    checkedChildren='Áp dụng'
                    unCheckedChildren='Không'
                  />
                </div>
              </Popconfirm>
            </Flex>
          </Item>
        </Col>
        <Col span={24}>
          <Item>
            <Flex justify='space-between' align='center' gap={16}>
              <Button danger size='large' className='w-full' onClick={() => setIsEdit(false)}>
                {t('common.button.cancel')}
              </Button>
              <Button htmlType='submit' type='primary' size='large' className='w-full'>
                {t('common.button.confirm')}
              </Button>
            </Flex>
          </Item>
        </Col>
      </Row>
    </Form>
  ) : (
    <Row gutter={[16, 16]}>
      <Col span={12}>Cổng thanh toán: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {data?.name}
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Phương thức thanh toán: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {data?.method}
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Loại tiền: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {data?.currency}
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Phí (%): </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {data?.feePercent} %
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Mức phí tối thiểu: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {formatMoney(data?.minFee)} {data?.currency}
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Mức phí tối đa: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {formatMoney(data?.maxFee)} {data?.currency}
      </Col>
      <Divider className='m-0' />

      <Col span={12}>Trạng thái: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <StatusCommon status={data?.status.toUpperCase()} variant='tag' />
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Trạng thái thu phí: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        <StatusCommon status={data?.isFeeActive.toUpperCase()} variant='tag' />
      </Col>
      <Divider className='m-0' />

      <Col span={12}>Ngày cấu hình: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {dayjs(data?.createdAt).format(FORMAT_DATE)}
      </Col>
      <Divider className='m-0' />
      <Col span={12}>Ngày cập nhật: </Col>
      <Col span={12} style={{ textAlign: 'right' }}>
        {dayjs(data?.updatedAt).format(FORMAT_DATE)}
      </Col>
      <Divider className='m-0' />
      {data.updatedByUser && (
        <>
          <Col span={12}>Người cập nhật: </Col>
          <Col span={12} style={{ textAlign: 'right' }}>
            {data.updatedByUser.fullName}
          </Col>
          <Divider className='m-0' />
        </>
      )}
      <Button size='middle' className='w-full' type='primary' onClick={() => setIsEdit(true)}>
        {t('common.button.edit')}
      </Button>
    </Row>
  )
}

export default DetailPaymentConfig
