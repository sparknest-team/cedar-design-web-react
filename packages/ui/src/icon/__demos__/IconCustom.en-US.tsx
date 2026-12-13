import { useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = { IconInfoCircle: CIconInfoCircle };

export default function IconCustom() {
  const [custom, setCustom] = useState(true);

  return (
    <IconProvider icons={icons}>
      <CSpace direction="column" align="flex-start" size={12}>
        <CCheckbox checked={custom} onValueChange={checked => setCustom(checked === true)}>
          Use custom artwork
        </CCheckbox>
        <CIcon
          name="info-circle"
          size={40}
          color="currentColor"
          role="img"
          aria-label={custom ? "Custom diamond icon" : "Information"}
        >
          {custom && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M12 2 22 12 12 22 2 12Z" />
              <path d="M8 12h8M12 8v8" />
            </svg>
          )}
        </CIcon>
      </CSpace>
    </IconProvider>
  );
}
