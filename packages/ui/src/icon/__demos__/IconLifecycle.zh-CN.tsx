import { Activity, useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {
  IconArrowLeft: CIconArrowLeft,
  IconArrowRight: CIconArrowRight,
};

export default function IconLifecycle() {
  const [active, setActive] = useState(true);
  const [name, setName] = useState("arrow-left");
  const [duration, setDuration] = useState(300);

  return (
    <IconProvider icons={icons}>
      <CSpace wrap align="center">
        <CButton onClick={() => setName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          切换名称
        </CButton>
        <CButton onClick={() => setActive(value => !value)}>切换激活</CButton>
        <CButton onClick={() => setDuration(value => (value ? 0 : 300))}>切换时长 {duration}ms</CButton>
        <Activity mode={active ? "visible" : "hidden"}>
          <CIcon name={name} transition={duration} size={32} aria-hidden="true" />
        </Activity>
      </CSpace>
      <p style={{ margin: "12px 0 0" }}>
        停用后切换名称，激活直接显示最新图标，不重放旧动画；时长变更取消旧阶段，0 立即显示最新名称。
      </p>
    </IconProvider>
  );
}
