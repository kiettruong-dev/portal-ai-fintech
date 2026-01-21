//node_modules
import { Button, Flex, Form, Input, Typography, type FormProps } from 'antd'
import { use } from 'react'
//components
//hooks
import { useAuth } from '@/hooks'
//utils
//contexts
import { BreakPointContext } from '@/context'
//constants
import type { LoginType } from '@/types'
const { Text, Title } = Typography
//styles
const LoginForm = () => {
  // -------------------------- VAR ---------------------------
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { mutationLogin } = useAuth()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const onFinish: FormProps['onFinish'] = (values: LoginType) => {
    mutationLogin.mutate(values)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <div style={{ width: 450 }}>
      <Flex vertical gap={32}>
        <Flex vertical gap={8} style={{ paddingBottom: '32px' }}>
          <Title style={{ letterSpacing: '5px' }} level={isMobile ? 2 : 1}>
            Đăng nhập
          </Title>
          <Text style={{ letterSpacing: '1px' }} type='secondary'>
            Đăng nhập vào tài khoản của bạn, để quản lý và theo dõi hoạt động của hệ thống.
          </Text>
        </Flex>
        <Form autoComplete='off' name='login-form' layout='vertical' style={{ width: '100%' }} onFinish={onFinish}>
          <Flex vertical gap={12}>
            <Form.Item
              required={false}
              label={<Text type='secondary'>Email</Text>}
              name='email'
              rules={[
                { required: true, message: `Email là bắt buộc` },
                { type: 'email', message: `Email không hợp lệ` }
              ]}
            >
              <Input variant='filled' placeholder={`Nhập email`} type='email' size='large' />
            </Form.Item>

            <Form.Item
              required={false}
              label={<Text type='secondary'>Mật khẩu</Text>}
              name='password'
              rules={[{ required: true, message: `Mật khẩu là bắt buộc` }]}
            >
              <Input.Password autoComplete='off' variant='filled' placeholder={`Nhập mật khẩu`} size='large' />
            </Form.Item>

            <Form.Item>
              <Button type='primary' htmlType='submit' size='large' style={{ width: '100%' }}>
                Đăng nhập
              </Button>
            </Form.Item>
          </Flex>
        </Form>
      </Flex>
    </div>
  )
}

export default LoginForm
