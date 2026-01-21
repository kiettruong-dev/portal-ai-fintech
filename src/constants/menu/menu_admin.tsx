import { menuEditor } from './menu_editor'
import { KEY_MENU } from '../keys'
import type { MenuItemType } from '@/types'
import { ROUTES } from '../routers'
import { MdCurrencyExchange, MdOutlinePayment } from 'react-icons/md'
import { GoHistory } from 'react-icons/go'
import { RiRefund2Line, RiSimCard2Line } from 'react-icons/ri'
import { FaRegChartBar } from 'react-icons/fa'
import { BiUser } from 'react-icons/bi'

export const menuAdmin = (): MenuItemType[] => [
  {
    key: [KEY_MENU.ORDER_HISTORY],
    icon: <GoHistory size={24} />,
    label: 'Lịch sử giao dịch',
    children: [
      {
        key: [KEY_MENU.ORDER_HISTORY],
        icon: <RiSimCard2Line size={24} />,
        label: 'Lịch sử mua ESim',
        url: ROUTES.PRIVATE.ADMIN.ROOT_ADMIN
      },
      {
        key: [KEY_MENU.ORDER_REFUND],
        icon: <RiRefund2Line size={24} />,
        label: 'Lịch sử hoàn tiền',
        url: ROUTES.PRIVATE.ADMIN.ORDER_REFUND
      }
    ]
  },
  {
    key: [KEY_MENU.STATISTICAL],
    icon: <FaRegChartBar size={24} />,
    label: 'Thống kê doanh thu',
    url: ROUTES.PRIVATE.ADMIN.STATISTICAL
  },
  {
    key: [KEY_MENU.CUSTOMER],
    icon: <BiUser size={24} />,
    label: 'Khách hàng',
    url: ROUTES.PRIVATE.ADMIN.CUSTOMER
  },

  {
    key: [KEY_MENU.PAYMENT],
    icon: <MdOutlinePayment size={24} />,
    label: 'Cấu hình thanh toán',
    url: ROUTES.PRIVATE.ADMIN.PAYMENT_CONFIG
  },
  {
    key: [KEY_MENU.EXCHANGE_RATE],
    icon: <MdCurrencyExchange size={24} />,
    label: 'Cấu hình tỷ giá',
    url: ROUTES.PRIVATE.ADMIN.EXCHANGE_RATE
  },
  ...menuEditor()
]
