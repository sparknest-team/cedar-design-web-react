import { useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {IconInfoCircle: CIconInfoCircle};

export default function IconCustom() {
  const [custom, setCustom] = useState(true);

  return (
    <IconProvider icons={icons}>
      <CSpace direction="column" align="flex-start" size={12}>
        <CCheckbox checked={custom} onValueChange={next => setCustom(next === true)}>
          Use custom artwork
        </CCheckbox>
        <p style={{ margin: 0 }}>
          <CIcon name="info-circle" size={28} role="img" aria-label={custom ? "Warehouse marker" : "Information"}>
            <>{custom && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M3 10 12 4l9 6v10H3zM9 20v-6h6v6" />
            </svg>}</>
          </CIcon>
        </p>
      </CSpace>
    </IconProvider>
  );
}
