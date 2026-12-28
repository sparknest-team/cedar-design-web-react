import { useState } from "react";
import "@cedar-design/ui-react/style";

export default function StyleColorsDemo() {
  const [dark, setDark] = useState(false);
  return (
    <CThemeProvider theme={dark ? "dark" : "light"} tag="section" aria-label="Delivery card colors">
      <div className="c-surface-page" style={{ padding: 16, borderRadius: 8 }}>
        <div className="c-surface-raised c-border-default" style={{ border: "1px solid", borderRadius: 8, padding: 16 }}>
          <h3 className="c-content-primary" style={{ margin: 0 }}>Parcel dispatched</h3>
          <p className="c-content-secondary">Expected delivery on Thursday.</p>
          <CCheckbox checked={dark} onValueChange={value => setDark(value === true)}>
            Dark background
          </CCheckbox>
        </div>
      </div>
    </CThemeProvider>
  );
}
