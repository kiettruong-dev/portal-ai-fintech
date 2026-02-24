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

      paddingBlock: 7,
      activeBorderColor: '#31B099',
      hoverBorderColor: '#31B099'
    },
    InputNumber: {
      activeBorderColor: '#31B099',
      hoverBorderColor: '#31B099'
    },
    Select: {
      activeBorderColor: '#31B099',
      hoverBorderColor: '#31B099',
      optionSelectedBg: '#31B0991A'
    },
    Menu: {
      itemSelectedBg: '#31B099',
      itemSelectedColor: '#fff',
      subMenuItemBg: 'transparent',
      subMenuItemSelectedColor: '#31B099'
    },
    Button: {
      colorPrimary: '#31B099',
      colorPrimaryHover: '#27917d',
      colorPrimaryBg: '#31B099',

      textTextHoverColor: '#27917d',

      contentFontSizeLG: 22,
      controlHeightLG: 45,

      controlHeight: 40,
      contentFontSize: 18
    },
    Tabs: {
      itemSelectedColor: '#31B099',
      itemHoverColor: '#31B099',
      inkBarColor: '#31B099'
    },
    DatePicker: {
      activeBorderColor: '#31B099',
      hoverBorderColor: '#31B099',
      colorPrimary: '#31B099',
      cellHoverWithRangeBg: '#31B0991A',
      cellActiveWithRangeBg: '#31B0991A'
    },
    Collapse: {
      headerPadding: 0,
      contentPadding: 0
    },
    Pagination: {
      colorPrimary: '#31B099',
      colorPrimaryHover: '#27917d'
    },
    Table: { cellPaddingInline: 0 }
  }
}
