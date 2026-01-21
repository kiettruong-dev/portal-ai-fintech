import { Flex, Image } from 'antd'
import { ContainerSider } from '../styled'
//node_modules
//components
import LayoutSiderMenu from './components/layout_sider_menu'
//hooks
//utils
//contexts
//constants
import logoText from '@/assets/logo_text.png'
import { use } from 'react'
import { GlobalContext } from '@/context'
import { WIDTH_SIDER, WIDTH_SIDER_LESS } from '@/constants'
//styles

const LayoutSider = () => {
  // -------------------------- VAR ---------------------------
  const { isCollapsed } = use(GlobalContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <ContainerSider
      trigger={null}
      collapsedWidth={WIDTH_SIDER_LESS}
      width={WIDTH_SIDER}
      collapsible
      collapsed={isCollapsed}
    >
      <Flex vertical gap={20} style={{ height: '100vh', padding: '0 20px' }}>
        <Flex justify='center' align='center' gap={10}>
          <Image width={150} preview={false} src={logoText}></Image>
        </Flex>

        <LayoutSiderMenu />
      </Flex>
    </ContainerSider>
  )
}

export default LayoutSider
