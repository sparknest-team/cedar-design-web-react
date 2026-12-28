import { useState } from "react";
import "@cedar-design/ui-react/style";

export default function StyleUtilitiesDemo() {
  const [dark, setDark] = useState(false);

  return (
    <CThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="样式与主题示例">
      <div className="c-surface-page c-elevation--2" style={{ borderRadius: 8, padding: 16 }}>
        <h3 className="c-content-primary c-text-subtitle-1-semibold" style={{ margin: 0 }}>配送进度</h3>
        <p className="c-content-secondary c-text-body-2-regular">订单已出库，等待承运方取件。</p>
        <CButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
          暗色模式
        </CButton>
      </div>
    </CThemeProvider>
  );
}
