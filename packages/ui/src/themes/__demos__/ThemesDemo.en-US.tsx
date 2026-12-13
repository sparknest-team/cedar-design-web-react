import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function BrandPreview() {
  const [dark, setDark] = useState(false);
  const mode = dark ? "dark" : "light";
  return <CThemeProvider theme={Themes.default[mode]} tag="section" aria-label="Built-in theme"
      style={{padding: 12, background: "var(--c-sys-color-surface-page)", color: "var(--c-sys-color-content-primary)"}}>
    <label><input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />Dark preset</label>
    <CButton status="primary">{"Preview"}</CButton>
  </CThemeProvider>;
}
