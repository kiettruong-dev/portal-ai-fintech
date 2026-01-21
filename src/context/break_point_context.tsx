import { Grid } from 'antd'
import React, { createContext, useState, type ReactNode } from 'react'

const { useBreakpoint } = Grid
interface BreakPointContextType {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
}
const BreakPointContext = createContext<BreakPointContextType>({
  isMobile: false,
  isTablet: false,
  isDesktop: false
})

const BreakPointProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { xs, sm, md, lg } = useBreakpoint()

  const [isMobile, setIsMobile] = useState<boolean>(!!xs)
  const [isTablet, setIsTablet] = useState<boolean>(!!md)
  const [isDesktop, setIsDesktop] = useState<boolean>(!!lg)

  React.useEffect(() => {
    setIsMobile(!!xs)
    setIsTablet(!!md)
    setIsDesktop(!!lg)
  }, [sm, md, lg])

  return <BreakPointContext value={{ isMobile, isTablet, isDesktop }}>{children}</BreakPointContext>
}

export { BreakPointContext, BreakPointProvider }
