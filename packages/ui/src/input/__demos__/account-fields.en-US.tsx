import { useState } from 'react'

export default function AccountFields() {
  const [value, setValue] = useState<string | null>('')
  return <>
    <CInput aria-label="Name" value={value} onChange={setValue} clearable placeholder="Name" />
    <CInputPassword aria-label="Password" />
  </>
}
