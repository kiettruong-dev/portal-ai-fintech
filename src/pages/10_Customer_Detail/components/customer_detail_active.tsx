//node_modules
import { Col, Flex, Row } from 'antd'
import Text from 'antd/es/typography/Text'
import dayjs from 'dayjs'
//components
import { AuthMethod } from '@/components'
//hooks
//utils
//contexts
//constants

import { FORMAT_DATE } from '@/constants'

//styles
const CustomerDetailActive = ({
  authMethod,
  createdAt,
  lastLoginAt,
  updatedAt
}: {
  authMethod: string
  createdAt: string
  lastLoginAt: string
  updatedAt: string
}) => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical gap={16}>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <Flex gap={6}>
            <Text>Phương Thức Đăng Ký:</Text>
            <AuthMethod variant='tag' status={authMethod} useColor={false} upperCase width={200} />
          </Flex>
        </Col>
        <Col span={12}>
          <Flex gap={6}>
            <Text>Ngày Tạo Tài Khoản:</Text>
            <Text>{dayjs(createdAt).format(FORMAT_DATE)}</Text>
          </Flex>
        </Col>
        <Col span={12}>
          <Flex gap={6}>
            <Text>Đăng Nhập Gần Nhất:</Text>
            <Text>{dayjs(lastLoginAt).format(FORMAT_DATE)}</Text>
          </Flex>
        </Col>
        <Col span={12}>
          <Flex gap={6}>
            <Text>Cập Nhật Gần Nhất:</Text>
            <Text>{dayjs(updatedAt).format(FORMAT_DATE)}</Text>
          </Flex>
        </Col>
      </Row>
      {/* <Table /> */}
    </Flex>
  )
}

export default CustomerDetailActive
