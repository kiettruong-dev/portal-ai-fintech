//node_modules
import { use, useEffect, useRef, useState } from 'react'
import { Avatar, Button, Dropdown, Flex, Tooltip, Typography, type MenuProps } from 'antd'
import dayjs from 'dayjs'
import { VscListFlat } from 'react-icons/vsc'
import { BsList } from 'react-icons/bs'
//components
//hooks
//utils
//contexts
import { BreakPointContext, GlobalContext } from '@/context'
//constants
//styles
import { ContainerHeader } from '../styled'
import { IoIosContract, IoIosExpand } from 'react-icons/io'
// import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks'
import type { ResponseAuthType } from '@/types'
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
  const { fullName } = (data?.data as ResponseAuthType) || {}

  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleLogout = () => {
    mutationLogout.mutate()
  }
  // const handleChangeLanguage = () => {
  //   i18n.language === 'vi' ? i18n.changeLanguage('en') : i18n.changeLanguage('vi')
  // }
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
      label: (
        <Button onClick={handleLogout} type='default' danger style={{ width: '100%' }}>
          Logout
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
            style={{
              background: '#fff',
              padding: '5px 20px',
              borderRadius: '100px',
              border: '1px solid #E2E6E9 '
            }}
          >
            <Flex gap={20} align='center'>
              {!isMobile && (
                <Typography.Text style={{ fontSize: '20px', textTransform: 'uppercase' }}>{timeHeader}</Typography.Text>
              )}

              {/* {i18n.language === 'vi' ? (
                // <Image
                //   style={{ cursor: 'pointer' }}
                //   width={70}
                //   preview={false}
                //   src={logoVN}
                //   onClick={handleChangeLanguage}
                // ></Image>
                <Typography.Text onClick={handleChangeLanguage} style={{ fontSize: '20px', cursor: 'pointer' }}>
                  VN
                </Typography.Text>
              ) : (
                <Typography.Text onClick={handleChangeLanguage} style={{ fontSize: '20px', cursor: 'pointer' }}>
                  EN
                </Typography.Text>
              )} */}
              <Tooltip title={!isExpand ? 'Mở rộng màn hình' : 'Thu nhỏ màn hình'}>
                {!isExpand ? (
                  <IoIosExpand size={24} style={{ cursor: 'pointer' }} onClick={toggleFullscreen} />
                ) : (
                  <IoIosContract size={24} style={{ cursor: 'pointer' }} onClick={toggleFullscreen} />
                )}
              </Tooltip>
              <Typography.Text style={{ fontSize: '20px' }}>{fullName}</Typography.Text>
              <Dropdown menu={{ items }} placement='bottomRight'>
                <Avatar size='large' src='https://i.pinimg.com/736x/bd/1f/08/bd1f08291190db18e9d9340c693305b7.jpg' />
              </Dropdown>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </ContainerHeader>
  )
}

export default LayoutHeader
