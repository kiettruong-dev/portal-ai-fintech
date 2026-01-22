import type { ThemeConfig } from 'antd'

export const theme: ThemeConfig = {
  token: {
    fontSize: 16
  },
  components: {
    Input: {
      colorFillTertiary: '#F1F3F5',
      paddingBlockLG: 10,
      inputFontSizeLG: 18,

      paddingBlock: 7
    },
    Menu: {
      itemSelectedBg: '#389e0d',
      itemSelectedColor: '#fff',
      subMenuItemBg: 'transparent',
      subMenuItemSelectedColor: '#389e0d'
    },
    Button: {
      colorPrimary: '#389e0d',
      colorPrimaryHover: '#52c41a',
      colorPrimaryBg: '#389e0d',

      textTextHoverColor: '#52c41a',

      contentFontSizeLG: 22,
      controlHeightLG: 45,

      controlHeight: 40,
      contentFontSize: 18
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
