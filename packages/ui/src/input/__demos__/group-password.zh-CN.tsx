import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <CForm readPretty={reading}>
      <CInput.Group>
        <CInput.GroupLabel>访问口令</CInput.GroupLabel>
        <CInput.Password aria-label="访问口令" defaultValue="demo-pass" defaultVisibility />
      </CInput.Group>
    </CForm>
    <CCheckbox checked={reading} onValueChange={checked => setReading(checked === true)}>查看只读结果</CCheckbox>
  </>;
}
