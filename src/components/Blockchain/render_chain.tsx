//outsource
import { useChainName } from '@/utils'
import { Flex, Image, Typography } from 'antd'
import { useState } from 'react'
//components
//actions
//selector
//function
//constants
//styled

const { Text } = Typography

const RenderChain = ({ chainId, justify }: { chainId: number; justify?: string }) => {
  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  const [isError, setIsError] = useState(false)
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  const handleError = () => {
    setIsError(true)
  }
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------
  return (
    <Flex justify={justify ? justify : 'start'} align='center' gap={8}>
      {!isError && (
        <Image preview={false} src={`/chains/${chainId}.png`} onError={handleError} width={22} alt='logo-chain' />
      )}
      <Text strong>{useChainName(chainId)}</Text>
    </Flex>
  )
}
export default RenderChain
