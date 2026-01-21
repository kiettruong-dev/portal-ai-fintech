//node_modules
//components
//hooks
//utils
//contexts
//constants

import { BreakPointContext } from '@/context'
import { useAuth } from '@/hooks'
import type { LoginType } from '@/types'
import { Button, Flex, Form, Input, Typography, type FormProps } from 'antd'
import { use } from 'react'
import { useTranslation } from 'react-i18next'
const { Text, Title } = Typography
//styles
const LoginForm = () => {
  // -------------------------- VAR ---------------------------
  const { isMobile } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { t } = useTranslation()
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
    <Flex justify='center' align='center' style={{ height: '100%' }}>
      <div style={{ width: 450 }}>
        <Flex vertical gap={32}>
          <Flex vertical gap={8}>
            <Title level={isMobile ? 2 : 1}>{t('auth.welcome_back')}</Title>
            <Text type='secondary'>{t('auth.login_prompt')}</Text>
          </Flex>
          <Form autoComplete='off' name='login-form' layout='vertical' style={{ width: '100%' }} onFinish={onFinish}>
            <Form.Item
              label={
                <Text strong type='secondary'>
                  Email
                </Text>
              }
              name='email'
              rules={[
                { required: true, message: `${t('validation.required_email')}` },
                { type: 'email', message: `${t('validation.invalid_email')}` }
              ]}
            >
              <Input
                variant='filled'
                placeholder={`${t('common.input_enter')} email`}
                type='email'
                size='large'
                style={{ fontSize: '18px' }}
              />
            </Form.Item>

            <Form.Item
              label={
                <Text strong type='secondary'>
                  {t('auth.password')}
                </Text>
              }
              name='password'
              rules={[{ required: true, message: `${t('validation.required_password')}` }]}
            >
              <Input.Password
                autoComplete='off'
                variant='filled'
                placeholder={`${t('common.input_enter')} ${t('auth.password').toLowerCase()}`}
                size='large'
                style={{ fontSize: '18px' }}
              />
            </Form.Item>

            <Form.Item>
              <Button type='primary' htmlType='submit' size='large' style={{ width: '100%' }}>
                {t('auth.login')}
              </Button>
            </Form.Item>
          </Form>
        </Flex>
      </div>
    </Flex>
  )
}

export default LoginForm
