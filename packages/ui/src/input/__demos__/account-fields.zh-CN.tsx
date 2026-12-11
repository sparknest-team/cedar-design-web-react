import { useState } from 'react'

export default function AccountFields() {
  const [value, setValue] = useState<string | null>('')
  return <>
    <CInput aria-label="姓名" value={value} onChange={setValue} clearable placeholder="姓名" />
    <CInputPassword aria-label="密码" />
  </>
}
