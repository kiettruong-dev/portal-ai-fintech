import { Typography } from "antd";
import styled from "styled-components";

const { Title } = Typography;
export const CustomTitle = styled(Title)`
  font-size: 55px !important;
  font-weight: 900 !important;
  word-spacing: 4px;
  letter-spacing: 2px;
  background: linear-gradient(to right, #363795, #0479c3);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`