import { Flex, Typography } from 'antd'
import styled from 'styled-components'
import { backgroundLogin } from '@/assets/images'

const { Title } = Typography
export const ContainerLogin = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  background-color: #eff0f3;
  background-image: url(${backgroundLogin});
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
`
export const ContainerLoginForm = styled(Flex)`
  height: 100vh;
  width: 100%;
  border-radius: 18px;
  /* background-color: rgba(255, 255, 255, 0.2); */
  /* box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px; */
`

export const CustomTitle = styled(Title)<{ fontSize?: number }>`
  font-size: ${({ fontSize }) => (fontSize ? `${fontSize}px` : '45px')} !important;
  font-weight: 800 !important;
  word-spacing: 4px;
`
