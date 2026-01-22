//node_modules
//components
//hooks
//utils
//contexts
//constants

import { currencies, FORMAT_DATE, KEY_QUERY, STATUS_COMMON } from '@/constants'
import { useExchangeRateConfig, useModal } from '@/hooks'
import type { ExchangeRateConfigItem } from '@/types'
import { calculateExchangeRate, formatMoney } from '@/utils'
import {
  Button,
  Col,
  Divider,
  Flex,
  Form,
  Input,
  InputNumber,
  Popconfirm,
  Row,
  Select,
  Tooltip,
  Typography
} from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { StatusCommon } from '../Status'
import { useTranslation } from 'react-i18next'
import { LuRefreshCcw } from 'react-icons/lu'
import { useQuery } from '@tanstack/react-query'

//styles
const { Text } = Typography
const { Item } = Form
const DetailExchangeRate = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  const { t } = useTranslation()
  // -------------------------- STATE -------------------------
  const [onTopValue, setOnTopValue] = useState<number | null>(0)
  const [finalValue, setFinalValue] = useState(0)
  const [targetCurrency, setTargetCurrency] = useState('')
  const [baseRate, setBaseRate] = useState(0)
  const [isRefresh, setIsRefresh] = useState(0)
  const [shouldFetchBaseRate, setShouldFetchBaseRate] = useState(false)
  const [isEdit, setIsEdit] = useState(false)

  // -------------------------- HOOKS -------------------------
  const { queryModal } = useModal()
  const data = queryModal.data as ExchangeRateConfigItem
  const { todoQuery, mutationUpdate } = useExchangeRateConfig()
  const {
    data: baseRateData,
    isLoading,
    isError
  } = useQuery({
    ...todoQuery.getBaseRate(targetCurrency),
    queryKey: [KEY_QUERY.BASE_RATE, targetCurrency, isRefresh],
    enabled: shouldFetchBaseRate
  })
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const fetchNewBaseRate = (currency: string) => {
    setTargetCurrency(currency)
    setShouldFetchBaseRate(true)
    setIsRefresh((prev) => prev + 1)
  }

  const handleRefresh = () => {
    setShouldFetchBaseRate(true)
    setIsRefresh((prev) => prev + 1)
  }
  const onFinish = (values: any) => {
    mutationUpdate.mutate({
      id: data.id,
      payload: values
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
    setIsEdit(false)
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    if (baseRateData?.data?.baseRate) {
      const newBaseRate = baseRateData.data.baseRate
      setBaseRate(newBaseRate)
      const newFinal = calculateExchangeRate(newBaseRate, Number(onTopValue || 0))
      setFinalValue(newFinal)
      form.setFieldsValue({ baseRate: newBaseRate })
      setShouldFetchBaseRate(false)
    }
  }, [baseRateData?.data?.baseRate])

  useEffect(() => {
    if (baseRate) {
      form.setFieldsValue({ baseRate })
    }
  }, [baseRate])

  useEffect(() => {
    if (onTopValue) {
      const finalValue = calculateExchangeRate(baseRate, Number(onTopValue))
      setFinalValue(finalValue)
    } else {
      setFinalValue(0)
    }
  }, [onTopValue, baseRate])

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        baseCurrency: data.baseCurrency,
        targetCurrency: data.targetCurrency,
        baseRate: data.baseRate,
        onTopType: data.onTopType,
        onTopValue: data.onTopValue
      })
      setTargetCurrency(data.targetCurrency)
      setOnTopValue(data.onTopValue)
      setFinalValue(data.finalRate)
      setBaseRate(data.baseRate)
    }
  }, [data])

  // -------------------------- RENDER ------------------------
  const optionCurrency = currencies
    .filter((item) => item.type !== 'crypto')
    .map((item) => {
      return {
        label: item.currency,
        value: item.currency
      }
    })
  // -------------------------- MAIN --------------------------

  return isEdit ? (
    <Form layout='vertical' form={form} onFinish={onFinish} initialValues={{ baseCurrency: 'USD' }}>
      <Item name='baseCurrency' label='Loại tiền gốc'>
        {/* <Select options={optionCurrency} size='large' placeholder='Chọn loại tiền gốc' /> */}
        <Input readOnly size='large'></Input>
      </Item>

      <Item
        name='targetCurrency'
        label='Loại tiền quy đổi'
        rules={[{ required: true, message: 'Vui lòng chọn loại tiền quy đổi' }]}
      >
        <Select
          showSearch
          onChange={fetchNewBaseRate}
          options={optionCurrency}
          size='large'
          placeholder='Chọn loại tiền quy đổi'
        />
      </Item>

      <Item
        name='baseRate'
        label={
          <Flex justify='space-between' align='center' gap={8}>
            <span>Tỷ giá gốc</span>
            <Tooltip title='Làm mới'>
              <LuRefreshCcw
                onClick={handleRefresh}
                style={{
                  cursor: 'pointer',
                  transition: 'transform 1s ease-in-out',
                  transform: isLoading ? 'rotate(360deg)' : 'rotate(0deg)'
                }}
              />
            </Tooltip>
          </Flex>
        }
        rules={[{ required: true, message: 'Vui lòng nhập tỷ giá' }]}
      >
        <InputNumber<number>
          disabled={isLoading || isError}
          min={0}
          formatter={(value) => {
            if (!value) return ''
            const [intPart, decimalPart] = `${value}`.split('.')
            const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            return decimalPart !== undefined ? `${formattedInt}.${decimalPart}` : formattedInt
          }}
          parser={(value) => Number(value?.replace(/,/g, '') || '0')}
          controls={false}
          style={{ width: '100%' }}
          size='large'
          placeholder='Nhập tỷ giá'
          addonAfter={targetCurrency}
        />
      </Item>

      <Item
        name='onTopValue'
        label='Giá trị cộng thêm (on-top)'
        rules={[{ required: true, message: 'Vui lòng nhập giá trị on-top' }]}
      >
        <InputNumber
          min={0}
          max={100}
          step={0.00001}
          addonAfter='%'
          style={{ width: '100%' }}
          size='large'
          placeholder='Nhập giá trị on-top'
          onChange={(e) => {
            setOnTopValue(e)
          }}
        />
      </Item>

      <Item label='Giá trị dự kiến sau on-top'>
        <InputNumber
          formatter={(value) => {
            if (!value) return ''
            const [intPart, decimalPart] = `${value}`.split('.')
            const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            return decimalPart !== undefined ? `${formattedInt}.${decimalPart}` : formattedInt
          }}
          parser={(value) => Number(value?.replace(/,/g, '') || '0')}
          readOnly
          min={0}
          style={{ width: '100%' }}
          size='large'
          placeholder='Giá trị sau on-top'
          defaultValue={finalValue}
          value={finalValue}
          addonAfter={targetCurrency}
        />
      </Item>
      <Item>
        <Flex gap={10}>
          <Button onClick={handleCancel} size='large' danger className='w-full'>
            Huỷ
          </Button>
          <Button htmlType='submit' type='primary' size='large' className='w-full'>
            {t('common.button.confirm')}
          </Button>
        </Flex>
      </Item>
    </Form>
  ) : (
    <Row gutter={[16, 16]}>
      <Col span={8}>
        <Text>Loại tiền gốc:</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <Text>{data.baseCurrency}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={8}>
        <Text>Loại tiền quy đổi:</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <Text>{data.targetCurrency}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={8}>
        <Text>Tỷ giá gốc:</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <Text>
          {formatMoney(data.baseRate, 0, 10)} {data.targetCurrency}
        </Text>
      </Col>
      <Divider className='m-0' />
      <Col span={8}>
        <Text>Giá trị on-top:</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <Text>{formatMoney(data.onTopValue, 0, 10)} %</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={8}>
        <Text>Giá bán ra</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <Text>
          {formatMoney(data.finalRate, 0, 10)} {data.targetCurrency}
        </Text>
      </Col>
      <Divider className='m-0' />
      <Col span={10}>
        <Text>Thời gian cập nhật tỷ giá</Text>
      </Col>
      <Col span={14} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data.fetchedRateAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />
      <Col span={8}>
        <Text>Trạng thái</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <StatusCommon status={data.status.toUpperCase()} variant='tag' useColor></StatusCommon>
      </Col>
      <Divider className='m-0' />
      <Col span={8}>
        <Text>Thời gian cập nhật</Text>
      </Col>
      <Col span={16} style={{ textAlign: 'right' }}>
        <Text>{dayjs(data.updatedAt).format(FORMAT_DATE)}</Text>
      </Col>
      <Divider className='m-0' />
      {data.updatedByUser && (
        <>
          <Col span={8}>
            <Text>Người cập nhật</Text>
          </Col>
          <Col span={16} style={{ textAlign: 'right' }}>
            <Text>{data.updatedByUser.fullName}</Text>
          </Col>
          <Divider className='m-0' />
        </>
      )}
      <Col span={24}>
        <Flex gap={16}>
          <Popconfirm
            cancelText={t('common.popConfirm.cancelText')}
            okText={t('common.popConfirm.okText')}
            title={`${t('common.popConfirm.title')} ${data.status.toUpperCase() === STATUS_COMMON.ACTIVE ? t('common.tooltip.status_inactive').toLowerCase() : t('common.tooltip.status_active').toLowerCase()}?`}
            onConfirm={() => handleUpdateStatus()}
          >
            <Button danger={data.status.toUpperCase() === STATUS_COMMON.ACTIVE} size='middle' className='w-full'>
              {data.status.toUpperCase() === STATUS_COMMON.ACTIVE
                ? t('common.tooltip.status_inactive')
                : t('common.tooltip.status_active')}
            </Button>
          </Popconfirm>
          <Button onClick={() => setIsEdit(true)} type='primary' size='middle' className='w-full'>
            {t('common.button.edit')}
          </Button>
        </Flex>
      </Col>
    </Row>
  )
}

export default DetailExchangeRate
