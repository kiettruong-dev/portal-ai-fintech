//node_modules
import { Player } from '@lottiefiles/react-lottie-player'
import { Button, Flex, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
//components
//hooks
//utils
//contexts
//constants
import { logo403, logo404, logoComingSoon } from '@/assets/images'
import { type NotificationCodeType } from '@/constants'
//styles

const { Text } = Typography

const NotifyPage = ({ code }: { code: NotificationCodeType }) => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const DATA_NOTIFY: Record<NotificationCodeType, { message: string; logo: any }> = {
    FORBIDDEN: {
      message: ' Bạn không có quyền truy cập trang này, vui lòng quay lại trang chủ',
      logo: logo403
    },
    NOT_FOUND: {
      message: ' Không tìm thấy trang, vui lòng quay lại trang chủ',
      logo: logo404
    },
    COMING_SOON: {
      message: ' Trang đang được xây dựng, vui lòng quay trở lại sau',
      logo: logoComingSoon
    }
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Flex vertical justify='center' align='center' gap={8}>
      <Player style={{ height: '50vh', width: '50vw' }} autoplay loop src={DATA_NOTIFY[code].logo}></Player>
      <Text style={{ fontSize: '32px', transform: 'uppercase' }}>{DATA_NOTIFY[code].message}</Text>
      <Button size='large' type='primary' onClick={() => navigate('/')}>
        Quay Lại Trang Chủ
      </Button>
    </Flex>
  )
}

export default NotifyPage
