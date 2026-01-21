import { Navigate, Outlet } from 'react-router-dom'
import { KEY_LOCAL, ROUTES } from '@/constants'
import { useAuth } from '@/hooks'
import { getKeyLocalStorage } from '@/utils'

const PublicRoute = () => {
  const { accessToken } = useAuth()
  const isLogin = !!accessToken
  const role = getKeyLocalStorage(KEY_LOCAL.ROLE)?.toUpperCase()

  const redirectPath: Record<string, string> = {
    ADMIN: ROUTES.PRIVATE.ADMIN.ROOT_ADMIN,
    EDITOR: ROUTES.PRIVATE.EDITOR.BLOG
  }

  if (isLogin) {
    return <Navigate to={redirectPath[role]} replace />
  }

  return <Outlet />
}

export default PublicRoute
