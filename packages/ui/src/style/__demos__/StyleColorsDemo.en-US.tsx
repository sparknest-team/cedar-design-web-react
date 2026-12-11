import { useState } from "react";
import "@cedar-design/ui-react/style";

export default function StyleColorsDemo() {
  const [dark, setDark] = useState(false);
  return (
    <CThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="Delivery card colors">
      <div className="c-bg-1" style={{ padding: 16 }}>
        <div className="c-bg-2 c-color-border-2" style={{ border: "1px solid", borderRadius: 8, padding: 16 }}>
          <h3 className="c-text-1" style={{ margin: 0 }}>Parcel dispatched</h3>
          <p className="c-text-2">Expected delivery on Thursday.</p>
          <CButton variant="outline" aria-pressed={dark} onClick={() => setDark(value => !value)}>
            Dark background
          </CButton>
        </div>
      </div>
    </CThemeProvider>
  );
}
