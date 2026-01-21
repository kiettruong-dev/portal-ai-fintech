import type { ThemeConfig } from 'antd'

export const theme: ThemeConfig = {
  token: {
    fontSize: 16
  },
  components: {
    Input: {
      colorFillTertiary: '#F1F3F5'
    },
    Menu: {
      itemSelectedBg: 'rgba(50, 60, 230, 0.1)',
      itemSelectedColor: '#323CE6',
      subMenuItemBg: 'transparent',
      subMenuItemSelectedColor: '#323CE6'
    },
    Button: {
      colorPrimary: '#323CE6',
      colorPrimaryHover: 'rgba(50,60,230,.85)',
      colorPrimaryBg: '#323CE6'
    },
    Tabs: {
      itemSelectedColor: '#ec8d4e',
      itemHoverColor: '#ec8d4e',
      inkBarColor: '#ec8d4e'
    },
    DatePicker: {
      activeBorderColor: '#ec8d4e',
      hoverBorderColor: '#ec8d4e',
      colorPrimary: '#ec8d4e',
      cellHoverWithRangeBg: '#fff7f2',
      cellActiveWithRangeBg: '#fff7f2'
    },
    Collapse: {
      headerPadding: 0,
      contentPadding: 0
    },
    Table: { cellPaddingInline: 0 }
  }
}
