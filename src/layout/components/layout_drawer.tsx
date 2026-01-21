//node_modules
import { useNavigate } from 'react-router-dom'
import { use } from 'react'
import { Button, Drawer, Image, Row } from 'antd'
//components
import LayoutSiderMenu from './components/layout_sider_menu'
//hooks
import { useAuth } from '@/hooks'
//utils
//contexts
import { GlobalContext } from '@/context'
//constants
import { WIDTH_SIDER } from '@/constants'
import logoText from '@/assets/logo_text.png'
//styles
const LayoutDrawer = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const { isCollapsed, toggleCollapse } = use(GlobalContext)

  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  const { mutationLogout } = useAuth()

  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleLogout = () => {
    mutationLogout.mutate()
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Drawer
      open={isCollapsed}
      onClose={toggleCollapse}
      closeIcon={false}
      className='custom-drawer'
      width={WIDTH_SIDER}
      title={
        <Row justify='center' align='middle'>
          <Image onClick={() => navigate('/')} alt='logo' src={logoText} preview={false} width={220} height={80} />
        </Row>
      }
    >
      <LayoutSiderMenu isMobile />
      <Button onClick={handleLogout} style={{ width: '100%', marginBottom: '30px' }}>
        Đăng xuất
      </Button>
    </Drawer>
  )
}

export default LayoutDrawer
