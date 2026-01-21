//node_modules
import { useLocation, useNavigate } from 'react-router-dom'
import { Flex, Menu, Tooltip } from 'antd'
//components
//hooks
//utils
// import { hightLightByUrl } from '@/utils/helper'
//contexts
// import { GlobalContext } from '@/context/global_context'
//constants
// import type { SubMenuItemType } from '@/router/private_router'

//styles
import { CsMenu } from '@/layout/styled'
import { menuEditor, menuAdmin, KEY_LOCAL } from '@/constants'
import type { SubMenuItemType } from '@/types'
import { getKeyLocalStorage, hightLightByUrl } from '@/utils'
import { use } from 'react'
import { GlobalContext } from '@/context'
// import { menuCommon } from '@/constants/menu/menu'

const LayoutSiderMenu = ({ isMobile }: { isMobile?: boolean }) => {
  // -------------------------- VAR ---------------------------
  const role = getKeyLocalStorage(KEY_LOCAL.ROLE)?.toUpperCase()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { isCollapsed } = use(GlobalContext)

  // -------------------------- HOOKS -------------------------

  // -------------------------- MENU --------------------------
  const menuMap: Record<string, () => any[]> = {
    ADMIN: menuAdmin,
    EDITOR: menuEditor
  }

  const menuItems = menuMap[role]?.()
  const currentKey = hightLightByUrl(menuItems, pathname)

  // -------------------------- FUNCTIONS ---------------------
  const handleClick = (url: string) => {
    navigate(url, { replace: true })
  }

  // -------------------------- MAIN --------------------------
  return (
    <CsMenu selectedKeys={currentKey} className='fixed-menu' mode='inline' _internalDisableMenuItemTitleTooltip>
      {menuItems.map((el) => {
        const key = el?.key?.find(Boolean)
        const icon = el?.icon

        const Title = (
          <Flex
            align='center'
            gap={12}
            justify={isMobile || !isCollapsed ? 'start' : 'center'}
            style={{ height: '100%', width: '100%', fontSize: '16px' }}
          >
            <Flex align='center' gap={10}>
              <Tooltip placement='rightTop' title={el?.label}>
                {icon}
              </Tooltip>
              {(isMobile || !isCollapsed) && el?.label}
            </Flex>
          </Flex>
        )

        if (el.children) {
          return (
            <Menu.SubMenu key={key} title={Title}>
              {el.children.map((it: SubMenuItemType) => {
                const subKey = it?.key?.find(Boolean)
                return (
                  <Menu.Item key={subKey} onClick={() => handleClick(it?.url)}>
                    <Flex
                      align='center'
                      gap={12}
                      justify='start'
                      style={{ height: '100%', width: '100%', fontSize: '16px' }}
                    >
                      {it?.icon || '-'}
                      {it?.label}
                    </Flex>
                  </Menu.Item>
                )
              })}
            </Menu.SubMenu>
          )
        }

        return (
          <Menu.Item
            key={key}
            onClick={() => handleClick(el.url ?? '')}
            style={{ paddingTop: '20px', paddingBottom: '20px' }}
          >
            {Title}
          </Menu.Item>
        )
      })}
    </CsMenu>
  )
}

export default LayoutSiderMenu
