//node_modules
import { Button, Flex, Image, Typography } from 'antd'
import { useNavigate, useRouteError } from 'react-router-dom'
//components
//hooks
//utils
//contexts
//constants
import { errorImage } from '@/assets/images'
//styles
import { CustomTitle } from './styled'
import logo_text from '@/assets/logo_text.png'
const { Text } = Typography
const ErrorBoundary = () => {
  // -------------------------- VAR ---------------------------
  const error = useRouteError()
  const navigate = useNavigate()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical style={{ height: '100vh' }} justify='center' align='center' gap={32}>
      <Flex
        vertical
        justify='end'
        gap={40}
        style={{ boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)', padding: 40, borderRadius: 16 }}
      >
        <Image width={150} preview={false} src={logo_text}></Image>

        <Flex justify='center' align='center'>
          <Flex align='start'>
            <Flex vertical gap={12} align='start' style={{ maxWidth: 400 }}>
              <CustomTitle>Oops..., Something Went Wrong!</CustomTitle>
              <Text>
                We're sorry — an unexpected error occurred and the page couldn’t be loaded. Please try again later. If
                the issue persists, contact our support team for assistance.
              </Text>
              <Text strong>Technical detail:</Text>
              <Text italic>{error instanceof Error ? error.message : 'Unknown error'}</Text>
              <Text>Thank you for your patience and understanding.</Text>
              <Button size='large' onClick={() => navigate('/')} type='primary'>
                Back to Home
              </Button>
            </Flex>
            <Image width={550} preview={false} src={errorImage}></Image>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  )
}

export default ErrorBoundary
