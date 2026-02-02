//node_modules
import { use, useEffect, useRef, useState } from 'react'
import { Avatar, Button, Dropdown, Flex, Tooltip, Typography, type MenuProps } from 'antd'
import dayjs from 'dayjs'
import { VscListFlat } from 'react-icons/vsc'
import { BsList } from 'react-icons/bs'
import { IoIosContract, IoIosExpand } from 'react-icons/io'
import { LuUser } from 'react-icons/lu'
import { IoMailOutline } from 'react-icons/io5'
//components
//hooks
import { useAuth } from '@/hooks'
//utils
import { useSortText } from '@/utils'
//contexts
import { BreakPointContext, GlobalContext } from '@/context'
//constants
import logo from '@/assets/logo_text.png'
import type { ResponseAuthType } from '@/types'
//styles
import { ContainerHeader } from '../styled'

const { Text } = Typography
const LayoutHeader = ({ height, width }: { height: number; width: number }) => {
  // -------------------------- VAR ---------------------------
  const isFullscreen = useRef(false)
  const { isCollapsed, toggleCollapse } = use(GlobalContext)
  const { isMobile } = use(BreakPointContext)
  // const { i18n } = useTranslation()
  // -------------------------- STATE -------------------------
  const [isExpand, setIsExpand] = useState(false)
  const [timeHeader, setTimeHeader] = useState(dayjs().format('HH:mm:ss - DD/MM/YYYY'))
  // -------------------------- HOOKS -------------------------
  const { queryAccount, mutationLogout } = useAuth()
  const data = queryAccount.data
  const { email, code } = (data?.data as ResponseAuthType) || {}

  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleLogout = () => {
    mutationLogout.mutate()
  }

  const toggleFullscreen = () => {
    const elem = document.documentElement

    if (!isFullscreen.current) {
      if (elem.requestFullscreen) {
        elem.requestFullscreen()
      } else if ((elem as any).webkitRequestFullscreen) {
        ;(elem as any).webkitRequestFullscreen()
      } else if ((elem as any).msRequestFullscreen) {
        ;(elem as any).msRequestFullscreen()
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      } else if ((document as any).webkitExitFullscreen) {
        ;(document as any).webkitExitFullscreen()
      } else if ((document as any).msExitFullscreen) {
        ;(document as any).msExitFullscreen()
      }
    }
    setIsExpand(!isExpand)
    isFullscreen.current = !isFullscreen.current
  }
  // -------------------------- EFFECTS -----------------------
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeHeader(dayjs().format('HH:mm:ss - DD/MM/YYYY'))
    }, 1000)
    return () => clearInterval(interval)
  }, [])
  // -------------------------- RENDER ------------------------
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: 'Thông tin tài khoản'
    },
    {
      type: 'divider'
    },
    {
      key: '2',
      icon: <LuUser size={20} />,
      label: <Text>{code}</Text>
    },
    {
      key: '3',
      icon: <IoMailOutline size={20} />,
      label: <Text ellipsis>{email}</Text>
    },
    {
      type: 'divider'
    },

    {
      key: '4',
      label: (
        <Button onClick={handleLogout} type='default' size='small' danger style={{ width: '100%' }}>
          Đăng xuất
        </Button>
      )
    }
  ]

  // -------------------------- MAIN --------------------------

  return (
    <ContainerHeader height={height} width={width}>
      <Flex justify='space-between' align='center'>
        {isCollapsed ? (
          <BsList style={{ cursor: 'pointer' }} size={40} onClick={toggleCollapse} />
        ) : (
          <VscListFlat style={{ cursor: 'pointer' }} size={40} onClick={toggleCollapse} />
        )}
        <Flex align='center' gap={20}>
          <Flex
            align='center'
            justify='end'
            style={{
              width: isMobile ? 'auto' : '540px',
              background: '#fff',
              padding: '5px 10px',
              borderRadius: '100px',
              border: '1px solid #E2E6E9 '
            }}
          >
            <Flex gap={20} align='center'>
              {!isMobile && (
                <Typography.Text style={{ fontSize: '20px', textTransform: 'uppercase' }}>{timeHeader}</Typography.Text>
              )}

              <Tooltip title={!isExpand ? 'Mở rộng màn hình' : 'Thu nhỏ màn hình'}>
                {!isExpand ? (
                  <IoIosExpand size={24} style={{ cursor: 'pointer' }} onClick={toggleFullscreen} />
                ) : (
                  <IoIosContract size={24} style={{ cursor: 'pointer' }} onClick={toggleFullscreen} />
                )}
              </Tooltip>
              <Tooltip title={email}>
                <Typography.Text style={{ fontSize: '20px' }}>{useSortText(email, 5, 10)}</Typography.Text>
              </Tooltip>
              <Dropdown menu={{ items }} placement='bottomRight'>
                <Avatar size='large' src={logo} />
              </Dropdown>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </ContainerHeader>
  )
}

export default LayoutHeader
