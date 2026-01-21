//node_modules
import { Tag, Typography } from 'antd'
import { useMemo } from 'react'
//components
//hooks
//utils
//contexts
//constants
import { ROLE } from '@/constants'
//styles
interface RoleProp {
  variant: 'text' | 'tag'
  role: string
  upperCase?: boolean
}
const { Text } = Typography
const Role = ({ variant, role, upperCase }: RoleProp) => {
  // -------------------------- VAR ---------------------------
  const ROLE_VNAME: Record<string, string> = {
    EDITOR: 'Biên tập'
  }
  const mappingRole = {
    [ROLE.EDITOR]: {
      color: '#ffa940',
      text: ROLE_VNAME[role]
    }
  }
  // -------------------------- STATE -------------------------
  // -------------------------- HOOKS -------------------------
  // -------------------------- QUERIES -----------------------
  // -------------------------- FUNCTIONS ---------------------
  // -------------------------- EFFECTS -----------------------
  // -------------------------- RENDER ------------------------
  const renderRole = useMemo(() => {
    if (!role) return null
    return mappingRole[role]
  }, [mappingRole, role])
  // -------------------------- MAIN --------------------------

  return variant === 'tag' ? (
    <Tag
      style={{ fontSize: '16px', padding: '2px 6px', width: '80px', textAlign: 'center', margin: 0 }}
      bordered={false}
      color={renderRole?.color}
    >
      {renderRole?.text.toUpperCase()}
    </Tag>
  ) : (
    <Text style={{ textTransform: upperCase ? 'uppercase' : 'none' }}>{renderRole?.text}</Text>
  )
}

export default Role
