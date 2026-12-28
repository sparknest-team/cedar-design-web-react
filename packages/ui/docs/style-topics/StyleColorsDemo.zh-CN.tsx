import { useState } from "react";
import "@cedar-design/ui-react/style";

export default function StyleColorsDemo() {
  const [dark, setDark] = useState(false);
  return (
    <CThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="配送卡片颜色示例">
      <div className="c-surface-page" style={{ padding: 16, borderRadius: 8 }}>
        <div className="c-surface-raised c-border-default" style={{ border: "1px solid", borderRadius: 8, padding: 16 }}>
          <h3 className="c-content-primary" style={{ margin: 0 }}>包裹已发出</h3>
          <p className="c-content-secondary">预计周四送达。</p>
          <CCheckbox checked={dark} onValueChange={value => setDark(value === true)}>
            暗色背景
          </CCheckbox>
        </div>
      </div>
    </CThemeProvider>
  );
}
