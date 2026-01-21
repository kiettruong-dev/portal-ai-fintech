import { Grid } from 'antd'
import React, { createContext, useState, type ReactNode } from 'react'

const { useBreakpoint } = Grid
interface BreakPointContextType {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  isLargeDesktop?: boolean
}
const BreakPointContext = createContext<BreakPointContextType>({
  isMobile: false,
  isTablet: false,
  isDesktop: false,
  isLargeDesktop: false
})

const BreakPointProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { xs, sm, md, lg, xl } = useBreakpoint()

  const [isMobile, setIsMobile] = useState<boolean>(!!xs)
  const [isTablet, setIsTablet] = useState<boolean>(!!md)
  const [isDesktop, setIsDesktop] = useState<boolean>(!!lg)
  const [isLargeDesktop, setIsLargeDesktop] = useState<boolean>(!!xl)

  React.useEffect(() => {
    setIsMobile(!!xs)
    setIsTablet(!!md)
    setIsDesktop(!!lg)
    setIsLargeDesktop(!!xl)
  }, [sm, md, lg, xl, xs])

  return (
    <BreakPointContext.Provider value={{ isMobile, isTablet, isDesktop, isLargeDesktop }}>
      {children}
    </BreakPointContext.Provider>
  )
}

export { BreakPointContext, BreakPointProvider }
