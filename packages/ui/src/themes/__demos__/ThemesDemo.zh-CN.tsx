import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Family = "default" | "maple";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  const [dark, setDark] = useState(false);
  const mode = dark ? "dark" : "light";
  return <CThemeProvider theme={Themes[family][mode]} tag="section" aria-label="内置主题"
      style={{padding: 12, background: "var(--c-sys-color-surface-page)", color: "var(--c-sys-color-content-primary)"}}>
    <select aria-label="配色主题" value={family} onChange={event => setFamily(event.target.value as Family)}>
      <option value="default">默认</option>
      <option value="maple">Maple</option>
    </select>
    <label><input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />深色预设</label>
    <CButton status="primary">{"预览"}</CButton>
  </CThemeProvider>;
}
