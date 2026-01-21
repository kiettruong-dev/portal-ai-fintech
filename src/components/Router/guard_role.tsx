import { KEY_LOCAL, ROUTES } from '@/constants'
import { Navigate, Outlet } from 'react-router-dom'
import Cookies from 'js-cookie'
import { getKeyLocalStorage } from '@/utils'

const GuardRole = ({ allowedRoles }: { allowedRoles: string[] }) => {
  const role = getKeyLocalStorage(KEY_LOCAL.ROLE)?.toUpperCase()
  if (!role) {
    Cookies.remove(KEY_LOCAL.ACCESS_TOKEN)
    Cookies.remove(KEY_LOCAL.REFRESH_TOKEN)
    return <Navigate to={ROUTES.PUBLIC.LOGIN} replace />
  }

  const isAllowed = allowedRoles.includes(role)

  return isAllowed ? <Outlet /> : <Navigate to={ROUTES.PUBLIC.UNAUTHORIZED} replace />
}

export default GuardRole
