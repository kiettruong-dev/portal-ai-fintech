import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import { theme } from './configs'
import { BreakPointProvider, GlobalProvider, DataOrderProvider } from './context'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true
    }
  }
})

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider theme={theme}>
        <GlobalProvider>
          <BreakPointProvider>
            <DataOrderProvider>{children}</DataOrderProvider>
          </BreakPointProvider>
        </GlobalProvider>
      </ConfigProvider>
    </QueryClientProvider>
  )
}

export default Providers
