//node_modules
import { Button, Flex, Form, Input, InputNumber, Select, Tooltip, type FormProps } from 'antd'
import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { LuRefreshCcw } from 'react-icons/lu'
//components
//hooks
import { useExchangeRateConfig, useModal } from '@/hooks'
//utils
import { calculateExchangeRate } from '@/utils'
//contexts
//constants
import { currencies, TYPE_ON_TOP } from '@/constants'
//styles
const { Item } = Form
const AddExchangeRate = () => {
  // -------------------------- VAR ---------------------------
  const [form] = Form.useForm()
  // -------------------------- STATE -------------------------
  const [onTopValue, setOnTopValue] = useState<number | null>(0)
  const [finalValue, setFinalValue] = useState(0)
  const [targetCurrency, setTargetCurrency] = useState('')
  const [baseRate, setBaseRate] = useState(0)
  const [isRefresh, setIsRefresh] = useState(new Date())
  // -------------------------- HOOKS -------------------------
  const { todoQuery, mutationCreate } = useExchangeRateConfig()
  const {
    data: baseRateData,
    isLoading,
    isError
  } = useQuery({
    ...todoQuery.getBaseRate(targetCurrency),
    queryKey: ['exchange-rate', targetCurrency, isRefresh]
  })
  const { handleCloseModal } = useModal()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleCancel = () => {
    form.resetFields()
    handleCloseModal()
  }
  const handleRefresh = () => {
    setIsRefresh(new Date())
  }
  const onFinish: FormProps['onFinish'] = (values) => {
    const payload = {
      ...values,
      onTopType: TYPE_ON_TOP.PERCENT
    }
    mutationCreate.mutate(payload)
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    if (baseRateData?.data?.baseRate) {
      setBaseRate(baseRateData.data.baseRate)
    }
  }, [baseRateData?.data.baseRate])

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
  }, [onTopValue])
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

  return (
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
          onChange={(value) => setTargetCurrency(value)}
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
          value={finalValue}
          addonAfter={targetCurrency}
        />
      </Item>
      <Item>
        <Flex gap={10}>
          <Button size='large' danger className='w-full' onClick={handleCancel}>
            Huỷ
          </Button>
          <Button htmlType='submit' size='large' className='w-full' type='primary'>
            Thêm
          </Button>
        </Flex>
      </Item>
    </Form>
  )
}

export default AddExchangeRate
