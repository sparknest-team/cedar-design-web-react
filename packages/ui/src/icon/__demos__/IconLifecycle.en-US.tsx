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
          Switch name
        </CButton>
        <CButton onClick={() => setName("unregistered")}>Unregistered name</CButton>
        <CButton onClick={() => setActive(value => !value)}>Toggle active</CButton>
        <CButton onClick={() => setDuration(value => (value ? 0 : 300))}>Toggle duration {duration}ms</CButton>
        <Activity mode={active ? "visible" : "hidden"}>
          <CIcon name={name} transition={duration} size={32} aria-hidden="true" />
        </Activity>
      </CSpace>
      <p style={{ margin: "12px 0 0" }}>
        Hidden changes commit on reveal without replaying old animations; unregistered names render no glyph.
      </p>
    </IconProvider>
  );
}
