import { useState } from "react";
import "@cedar-design/ui-react/style";

export default function StyleColorsDemo() {
  const [dark, setDark] = useState(false);
  return (
    <CThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="配送卡片颜色示例">
      <div className="c-bg-1" style={{ padding: 16 }}>
        <div className="c-bg-2 c-color-border-2" style={{ border: "1px solid", borderRadius: 8, padding: 16 }}>
          <h3 className="c-text-1" style={{ margin: 0 }}>包裹已发出</h3>
          <p className="c-text-2">预计周四送达。</p>
          <CButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
            暗色背景
          </CButton>
        </div>
      </div>
    </CThemeProvider>
  );
}
