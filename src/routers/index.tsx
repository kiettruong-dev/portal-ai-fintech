import { createBrowserRouter } from 'react-router-dom'
import { ADMIN_ROUTER, EDITOR_ROUTER } from './private_router'
import LayoutRoot from '@/layout/layout_root'
import { NOTIFICATION_CODE, ROLE, ROUTES, type NotificationCodeType } from '@/constants'
import LoginPage from '@/pages/01_Login/login_page'
import { GuardRole, ProtectedRouter, PublicRoute } from '@/components'
import NotifyPage from '@/pages/00_Notify/notify_page'
import ErrorBoundary from '@/pages/00_ErrorBoundary/error_boundary'

export const ROOT_ROUTE = createBrowserRouter([
  {
    path: '/',
    element: <PublicRoute />,
    children: [
      {
        index: true,
        element: <LoginPage />
      },
      {
        path: ROUTES.PUBLIC.LOGIN,
        element: <LoginPage />
      }
    ]
  },
  {
    path: '/',
    element: <ProtectedRouter />,
    children: [
      {
        element: <LayoutRoot />,
        children: [
          {
            element: <GuardRole allowedRoles={[ROLE.ADMIN]} />,
            children: ADMIN_ROUTER
          },
          {
            element: <GuardRole allowedRoles={[ROLE.EDITOR, ROLE.ADMIN]} />,
            children: EDITOR_ROUTER
          }
        ],
        errorElement: <ErrorBoundary />
      }
    ]
  },
  {
    path: ROUTES.PUBLIC.UNAUTHORIZED,
    element: <div>UNAUTHORIZED</div>
  },
  {
    path: '*',
    element: <NotifyPage code={NOTIFICATION_CODE.NOT_FOUND as NotificationCodeType} />
  }
])
