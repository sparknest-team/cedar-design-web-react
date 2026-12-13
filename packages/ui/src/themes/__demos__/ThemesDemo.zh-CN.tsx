import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function BrandPreview() {
  const [dark, setDark] = useState(false);
  const mode = dark ? "dark" : "light";
  return <CThemeProvider theme={Themes.default[mode]} tag="section" aria-label="内置主题"
      style={{padding: 12, background: "var(--c-sys-color-surface-page)", color: "var(--c-sys-color-content-primary)"}}>
    <label><input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />深色预设</label>
    <CButton status="primary">{"预览"}</CButton>
  </CThemeProvider>;
}
