import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function BrandPreview() {
  const [dark, setDark] = useState(false);
  const mode = dark ? "dark" : "light";
  return <CThemeProvider theme={Themes.default[mode]} tag="section" aria-label="内置主题"
      style={{padding: 12, background: "var(--c-sys-color-surface-page)", color: "var(--c-sys-color-content-primary)"}}>
    <CCheckbox checked={dark} onValueChange={checked => setDark(checked === true)}>深色预设</CCheckbox>
    <CButton status="primary">{"预览"}</CButton>
  </CThemeProvider>;
}
