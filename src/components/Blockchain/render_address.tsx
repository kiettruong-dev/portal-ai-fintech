//outsource
import { useChainExplorer, useSortText } from '@/utils'
import { Typography } from 'antd'
import type { FC } from 'react'
//components
//actions
//selector
//function
//constants
//styled
const { Link } = Typography

interface AddressProps {
  address: string
  chainId: number
  type: 'tx' | 'address' | 'token'
  startCharacters?: number
  endCharacters?: number
  isStrong?: boolean
  fontSize?: string
}
const RenderAddress: FC<AddressProps> = ({
  address,
  chainId,
  type,
  startCharacters,
  endCharacters,
  isStrong = false,
  fontSize = '14px'
}) => {
  // -------------------------- VAR ---------------------------

  const renderHash = useSortText(address, startCharacters, endCharacters)
  const explorer = useChainExplorer(chainId)
  // -------------------------- STATE -------------------------
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------
  const renderExplorer = `${explorer}/${type}/${address}`
  // -------------------------- MAIN --------------------------
  if (!address) return null
  return (
    <Link
      style={{ fontSize: `${fontSize}` }}
      strong={isStrong}
      copyable={{ text: address }}
      href={renderExplorer}
      target='_blank'
    >
      {renderHash}
    </Link>
  )
}

export default RenderAddress
