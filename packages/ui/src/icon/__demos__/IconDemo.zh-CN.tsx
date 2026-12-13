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
        name 是已注册图标的名称。本例提供 arrow-left、arrow-right、check-circle、info-circle、refresh、search；子元素存在时优先显示子元素内容。
      </p>
      <CSpace wrap align="center" size={24}>
        <CButton onClick={() => setIconName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          切换图标
        </CButton>
        <CIcon name={iconName} size={32} transition={300} aria-label={iconName} role="img" />
      </CSpace>
    </IconProvider>
  );
}
