import React, { createContext, useState, type ReactNode } from 'react'

interface GlobalContextType {
  isCollapsed: boolean
  toggleCollapse: () => void
  isLight: boolean
  toggleLight: () => void
}
const GlobalContext = createContext<GlobalContextType>({
  isCollapsed: false,
  toggleCollapse: () => null,
  isLight: true,
  toggleLight: () => null
})

const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isLight, setIsLight] = useState(true)
  const toggleCollapse = () => {
    setIsCollapsed((prev) => !prev)
  }
  const toggleLight = () => {
    setIsLight((prev) => !prev)
  }

  return <GlobalContext value={{ isCollapsed, toggleCollapse, isLight, toggleLight }}>{children}</GlobalContext>
}

export { GlobalContext, GlobalProvider }
