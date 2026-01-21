export interface MenuItemType {
  key?: string[]
  icon: React.ReactNode
  label: string
  url?: string
  children?: SubMenuItemType[]
}
export interface SubMenuItemType {
  key: string[]
  icon: React.ReactNode
  label: string
  url: string
}
