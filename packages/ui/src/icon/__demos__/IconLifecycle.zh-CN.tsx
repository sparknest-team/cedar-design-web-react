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
      <CSpace wrap align="center" size={12}>
        <CButton onClick={() => setName(value => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          切换名称
        </CButton>
        <CButton onClick={() => setName("unregistered")}>未注册名称</CButton>
        <CButton onClick={() => setActive(value => !value)}>切换激活</CButton>
        <CButton onClick={() => setDuration(value => (value ? 0 : 300))}>切换时长 {duration}ms</CButton>
        <Activity mode={active ? "visible" : "hidden"}>
          <CIcon name={name} transition={duration} size={32} aria-hidden="true" />
        </Activity>
      </CSpace>
      <p style={{ margin: "12px 0 0" }}>
        隐藏时切换名称，恢复后直接显示最新图标，不重放旧动画；未注册名称显示为空。
      </p>
    </IconProvider>
  );
}
