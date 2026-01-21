import { Flex } from 'antd'
import styled from 'styled-components'

export const ModuleTotal = styled(Flex)`
  height: fit-content;
  padding: 24px;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
`
export const Wrapper = styled(Flex)`
  flex-direction: column;
  height: fit-content;
  padding: 24px;
  background-color: #fff;
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
`
export const WrapperModuleTotal = styled.div<{ $bgColor: string; width: number; height: number }>`
  background: ${(props) => props.$bgColor};
  width: ${(props) => `${props.width}px`};
  height: ${(props) => `${props.height}px`};
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`
