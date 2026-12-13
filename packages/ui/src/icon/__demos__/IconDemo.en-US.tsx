import { useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {
  IconArrowLeft: CIconArrowLeft,
  IconArrowRight: CIconArrowRight,
  IconCheckCircle: CIconCheckCircle,
  IconInfoCircle: CIconInfoCircle,
  IconRefresh: CIconRefresh,
  IconSearch: CIconSearch,
};

export default function IconDynamicName() {
  const [iconName, setIconName] = useState("arrow-left");

  return (
    <IconProvider icons={icons}>
      <p style={{ margin: "0 0 12px" }}>
        name is a registered icon name. This example provides arrow-left, arrow-right, check-circle, info-circle, refresh, search; children take priority over name.
      </p>
      <CSpace wrap align="center" size={24}>
        <CButton onClick={() => setIconName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          Change icon
        </CButton>
        <CIcon name={iconName} size={32} transition={300} aria-label={iconName} role="img" />
      </CSpace>
    </IconProvider>
  );
}
