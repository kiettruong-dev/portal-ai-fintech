import { KEY_LOCAL, ROUTES } from '@/constants'
import { useAuth } from '@/hooks'
import { getKeyLocalStorage } from '@/utils'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

const ProtectedRouter = () => {
  const { accessToken } = useAuth()
  const isLogin = !!accessToken
  const role = getKeyLocalStorage(KEY_LOCAL.ROLE)?.toUpperCase()
  const location = useLocation()

  const redirectPath: Record<string, string> = {
    ADMIN: ROUTES.PRIVATE.ADMIN.ROOT_ADMIN,
    EDITOR: ROUTES.PRIVATE.EDITOR.BLOG
  }

  const expectedPath = redirectPath[role]
  const isRootPath = location.pathname === '/'

  if (!isLogin) {
    return <Navigate to={ROUTES.PUBLIC.LOGIN} replace />
  }

  if (expectedPath && isRootPath) {
    return <Navigate to={expectedPath} replace />
  }

  return <Outlet />
}

export default ProtectedRouter
