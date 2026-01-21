//node_modules
import { Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
//components
//hooks
//utils
//contexts
//constants
//styles

const { Text } = Typography
interface NavigateUserProps {
  url: string
  name: string
  fontSize?: string
}
const NavigateUser = ({ url, name, fontSize }: NavigateUserProps) => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  const handleNavigateUser = () => {
    navigate(url)
  }
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <Text style={{ cursor: 'pointer', color: '#1677ff', fontSize }} onClick={handleNavigateUser}>
      {name}
    </Text>
  )
}

export default NavigateUser
