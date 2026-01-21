import { Menu } from 'antd'
import { Header } from 'antd/es/layout/layout'
import Sider from 'antd/es/layout/Sider'
import styled from 'styled-components'
export const ContainerContent = styled.div<{ width: number }>`
  position: relative;
  width: ${(props) => `calc(100% - ${props.width}px)`};
  height: auto;
  min-height: 100vh;
  left: ${(props) => `${props.width}px`};
  background: #f5f7f9;
  transition: all 0.5s;
`

export const ContainerItem = styled.div<{ top: number }>`
  width: 100%;
  padding: 0 20px;
  position: absolute;
  top: ${(props) => `${props.top}px`};
  right: 0px;
  background-color: #f5f7f9;
`

export const ContainerHeader = styled(Header)<{ height: number; width: number }>`
  height: ${(props) => `${props.height}px`};
  width: ${(props) => `calc(100% - ${props.width}px)`};
  color: #000;
  padding: 20px 20px;
  background-color: transparent;
  backdrop-filter: blur(8px);
  position: fixed;
  top: 0;
  right: 0;
  z-index: 1;
  transition: all 0.5s;
  z-index: 100;
`

export const ContainerSider = styled(Sider)<{ width: number }>`
  text-align: center;
  padding-top: 20px;
  color: #000;
  background-color: #fff;
  position: fixed;
  z-index: 1;
  transition: all 0.5s;
`

export const CsMenu = styled(Menu)`
  scrollbar-width: none;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: none;
  border-inline-end: none !important;
  max-height: calc(100vh - 64px);
  /* padding: 10px 15px 10px 10px; */
  height: 100%;
  width: 100% !important;
  background-color: #fff;
  border-radius: 0 0 20px 20px;
  transition: all 0.5s;
`
