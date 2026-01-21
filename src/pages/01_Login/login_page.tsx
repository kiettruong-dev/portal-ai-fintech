import { Col, Flex, Image, Row } from 'antd'
import { useTranslation } from 'react-i18next'
import { use } from 'react'
//node_modules
//components
import LoginForm from './components/login_form'
import LoginSlider from './components/login_slider'
//hooks
//utils
//contexts
import { BreakPointContext } from '@/context'
//constants
import logoText from '@/assets/logo_text.png'
import logoVN from '@/assets/logo_vn.png'
import logoEN from '@/assets/logo_en.png'
//styles

const LoginPage = () => {
  // -------------------------- VAR ---------------------------
  const { isDesktop } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { i18n } = useTranslation()
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleChangeLanguage = () => {
    i18n.language === 'vi' ? i18n.changeLanguage('en') : i18n.changeLanguage('vi')
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <div style={{ padding: '24px', overflowX: 'hidden', overflowY: 'hidden' }}>
      <Row style={{ height: 'calc(100vh - 48px)', width: '100%' }} gutter={16} wrap={false}>
        <Col sm={24} lg={14}>
          <Flex justify='space-between'>
            <Image width={150} preview={false} src={logoText}></Image>
            {i18n.language === 'vi' ? (
              <Image
                style={{ cursor: 'pointer' }}
                width={50}
                preview={false}
                src={logoVN}
                onClick={handleChangeLanguage}
              ></Image>
            ) : (
              <Image
                style={{ cursor: 'pointer' }}
                width={50}
                preview={false}
                src={logoEN}
                onClick={handleChangeLanguage}
              ></Image>
            )}
          </Flex>
          <LoginForm />
        </Col>
        {isDesktop && (
          <Col span={10}>
            <LoginSlider />
          </Col>
        )}
      </Row>
    </div>
  )
}

export default LoginPage
