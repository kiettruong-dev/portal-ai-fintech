import { Col, Flex, Image, Row } from 'antd'
import { use } from 'react'
//node_modules
//components
import LoginForm from './components/login_form'
//hooks
//utils
//contexts
import { BreakPointContext } from '@/context'
//constants
import logoText from '@/assets/logo_text.png'
//styles
import { ContainerLogin } from './styled'

const LoginPage = () => {
  // -------------------------- VAR ---------------------------
  const { isDesktop, isLargeDesktop } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------

  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <div style={{ overflowX: 'hidden', overflowY: 'hidden' }}>
      <Row style={{ width: '100%' }} justify={'space-between'} wrap={false}>
        {isDesktop && (
          <Col span={14}>
            <ContainerLogin />
          </Col>
        )}
        <Col sm={24} lg={10}>
          <Flex vertical>
            <Flex justify={isDesktop ? 'end' : 'center'} align='center' style={{ padding: '20px' }}>
              <Image width={isDesktop ? 50 : 80} preview={false} src={logoText}></Image>
            </Flex>
            <Flex justify='center' align='center' style={{ minHeight: 'calc(100vh - 160px)' }}>
              <LoginForm />
            </Flex>
          </Flex>
        </Col>
      </Row>
    </div>
  )
}

export default LoginPage
