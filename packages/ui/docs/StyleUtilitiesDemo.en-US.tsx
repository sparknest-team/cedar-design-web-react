import { useState } from "react";
import "@cedar-design/ui-react/style";

export default function StyleUtilitiesDemo() {
  const [dark, setDark] = useState(false);

  return (
    <CThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="Styles and theme example">
      <div className="c-surface-page c-elevation--2" style={{ borderRadius: 8, padding: 16 }}>
        <h3 className="c-content-primary c-text-subtitle-1-semibold" style={{ margin: 0 }}>Delivery status</h3>
        <p className="c-content-secondary c-text-body-2-regular">The order is ready for carrier pickup.</p>
        <CButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
          Dark mode
        </CButton>
      </div>
    </CThemeProvider>
  );
}
