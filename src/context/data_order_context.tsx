import type { OrderDetailItem } from '@/types'
import React, { createContext, useState, type ReactNode } from 'react'

interface DataOrderContextType {
  dataOrder: OrderDetailItem | null
  setDataOrder: React.Dispatch<React.SetStateAction<OrderDetailItem | null>>
}
const DataOrderContext = createContext<DataOrderContextType>({
  dataOrder: null,
  setDataOrder: () => {}
})

const DataOrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [dataOrder, setDataOrder] = useState<OrderDetailItem | null>(null)

  return <DataOrderContext value={{ dataOrder, setDataOrder }}>{children}</DataOrderContext>
}

export { DataOrderContext, DataOrderProvider }
