import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <CForm readPretty={reading}>
      <CInput.Group>
        <CInput.GroupLabel>Access phrase</CInput.GroupLabel>
        <CInput.Password aria-label="Access phrase" defaultValue="demo-pass" defaultVisibility />
      </CInput.Group>
    </CForm>
    <CCheckbox checked={reading} onValueChange={checked => setReading(checked === true)}>View read mode</CCheckbox>
  </>;
}
