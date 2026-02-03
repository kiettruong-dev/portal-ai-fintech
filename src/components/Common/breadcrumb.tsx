//node_modules
import { Breadcrumb as BreadcrumbAnt, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
//components
//hooks
//utils
//contexts
//constants
//styles

const { Text } = Typography
interface BreadcrumbProps {
  currentTitle: string
  router: string
  preTitle: string
}
const Breadcrumb = ({ currentTitle, preTitle, router }: BreadcrumbProps) => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  // -------------------------- MAIN --------------------------

  return (
    <BreadcrumbAnt
      separator='>'
      items={[
        {
          title: (
            <Text style={{ cursor: 'pointer' }} onClick={() => navigate(router)}>
              {preTitle}
            </Text>
          )
        },
        {
          title: <Text>{currentTitle}</Text>
        }
      ]}
    />
  )
}

export default Breadcrumb
