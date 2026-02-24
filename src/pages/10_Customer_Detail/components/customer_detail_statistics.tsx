//node_modules
import { Col, Flex, Row } from 'antd'
import { BiDollar } from 'react-icons/bi'
import { GoHistory } from 'react-icons/go'
import { MdOutlineSimCard } from 'react-icons/md'
import Text from 'antd/es/typography/Text'
import Title from 'antd/es/typography/Title'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
//components
//hooks
import { useCustomer } from '@/hooks'
//utils
//contexts
//constants

//styles
const CustomerDetailStatistics = ({ customerId }: { customerId: string }) => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { todoQuery } = useCustomer()
  const queryData = useQuery(todoQuery.statisticalCustomerPurchase(customerId || ''))
  const statistics = queryData.data?.data
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={16} style={{ marginTop: '28px' }}>
      <Row gutter={[24, 24]}>
        <Col lg={12} xxl={8}>
          <ModuleItem
            title='Tổng Số Đơn Hàng'
            valueSuccess={statistics?.totalOrdersSuccess || 0}
            valuePending={statistics?.totalOrdersPending || 0}
            subTitleSuccess='Thành công'
            subTitlePending='Chờ xử lý'
            colorIconBg='#e6f7ff'
            colorIconInnerBg='#bae7ff'
            icon={<MdOutlineSimCard size={24} color='#1890ff' />}
          />
        </Col>
        <Col lg={12} xxl={8}>
          <ModuleItem
            title='Tổng Giá Trị Đơn Hàng'
            valueSuccess={Number(statistics?.totalAmountOrdersSuccess.toFixed(2)) || 0}
            valuePending={Number(statistics?.totalAmountOrdersPending.toFixed(2)) || 0}
            subTitleSuccess='Đã thanh toán'
            subTitlePending='Chưa thanh toán'
            colorIconBg='#f3ffe7'
            colorIconInnerBg='#d9f7be'
            icon={<BiDollar size={24} color='#52c41a' />}
            suffix={'$'}
          />
        </Col>
        <Col lg={24} xxl={8}>
          <ModuleItem
            title='Đơn Hàng Gần Nhất'
            valueSuccess={Number(statistics?.lastOrder?.totalAmount.toFixed(2)) || 0}
            subTitleSuccess='Hoàn thành'
            subTitlePending='Chờ xử lý'
            colorIconBg='#fff7e6'
            colorIconInnerBg='#ffe7ba'
            icon={<GoHistory size={24} color='#faad14' />}
            suffix={'$'}
            mode='single'
            subTitleSingle={
              statistics?.lastOrder && (
                <Text type='secondary'>
                  Mã hoá đơn: {statistics?.lastOrder?.code} - Ngày tạo:
                  {dayjs(statistics?.lastOrder?.createdAt).format('DD/MM/YYYY')}
                </Text>
              )
            }
          />
        </Col>
      </Row>
    </Flex>
  )
}

export default CustomerDetailStatistics

const ModuleItem = ({
  valueSuccess,
  valuePending,
  subTitleSuccess,
  subTitlePending,
  colorIconBg,
  colorIconInnerBg,
  title,
  icon,
  mode = 'multi',
  subTitleSingle,
  suffix
}: {
  valueSuccess?: number
  valuePending?: number
  subTitleSuccess?: string
  subTitlePending?: string
  colorIconBg?: string
  colorIconInnerBg?: string
  title: string
  icon?: React.ReactNode
  mode?: 'multi' | 'single'
  subTitleSingle?: React.ReactNode
  suffix?: React.ReactNode
}) => {
  return (
    <Flex
      vertical
      gap={16}
      style={{ padding: '16px', border: '1px solid #E2E6E9', borderRadius: '8px', height: '100%' }}
    >
      <Flex align='center' gap={8}>
        <div style={{ padding: '6px', backgroundColor: colorIconBg, borderRadius: '50%' }}>
          <Flex
            align='center'
            justify='center'
            style={{
              padding: '4px',
              width: '32px',
              height: '32px',
              backgroundColor: colorIconInnerBg,
              borderRadius: '50%'
            }}
          >
            {icon}
          </Flex>
        </div>
        <Title level={5} type='secondary'>
          {title}
        </Title>
      </Flex>
      {mode === 'single' ? (
        <Flex vertical align='start' gap={4}>
          <Title level={2}>
            {valueSuccess} {suffix}
          </Title>
          {subTitleSingle}
        </Flex>
      ) : (
        <Row gutter={40}>
          <Col span={12}>
            <Flex vertical align='start'>
              <Title level={2}>
                {valueSuccess} {suffix}
              </Title>
              <Flex align='center' gap={4}>
                <div
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#52c41a',
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex'
                  }}
                >
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fff' }}></div>
                </div>
                <Text>{subTitleSuccess}</Text>
              </Flex>
            </Flex>
          </Col>
          <Col span={12} style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Flex vertical align='start'>
              <Title level={2}>
                {valuePending} {suffix}
              </Title>
              <Flex align='center' gap={4}>
                <div
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#faad14',
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex'
                  }}
                >
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fff' }}></div>
                </div>
                <Text>{subTitlePending}</Text>
              </Flex>
            </Flex>
          </Col>
        </Row>
      )}
    </Flex>
  )
}
