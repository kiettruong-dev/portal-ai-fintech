//node_modules
import { Layout } from 'antd'
import { Content } from 'antd/es/layout/layout'
import { Outlet } from 'react-router-dom'
import { use } from 'react'
//components
import LayoutSider from './components/layout_sider'
import LayoutHeader from './components/layout_header'
import RootModal from '@/components/Modals'
//hooks
//utils
//contexts
import { BreakPointContext, GlobalContext } from '@/context'
//constants
import { HEIGHT_HEADER, WIDTH_SIDER, WIDTH_SIDER_LESS } from '@/constants'
//styles
import { ContainerContent, ContainerItem } from './styled'
import LayoutDrawer from './components/layout_drawer'

const LayoutRoot = () => {
  // -------------------------- VAR ---------------------------
  const { isCollapsed } = use(GlobalContext)
  const { isDesktop } = use(BreakPointContext)
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------
  return (
    <Layout style={{ height: '100vh' }}>
      {isDesktop ? <LayoutSider /> : <LayoutDrawer />}

      <Content style={{ width: '100%' }}>
        <ContainerContent width={isDesktop ? (isCollapsed ? WIDTH_SIDER_LESS : WIDTH_SIDER) : 0}>
          <LayoutHeader height={HEIGHT_HEADER} width={isDesktop ? (isCollapsed ? WIDTH_SIDER_LESS : WIDTH_SIDER) : 0} />
          <ContainerItem top={HEIGHT_HEADER}>
            <Outlet />
            <RootModal />
          </ContainerItem>
        </ContainerContent>
      </Content>
    </Layout>
  )
}

export default LayoutRoot
