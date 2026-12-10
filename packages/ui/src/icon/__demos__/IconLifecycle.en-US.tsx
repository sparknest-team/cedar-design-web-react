import { Activity, useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {IconCheckCircle: CIconCheckCircle, IconCloseCircle: CIconCloseCircle};

export default function IconLifecycle() {
  const [visible, setVisible] = useState(true);
  const [name, setName] = useState("check-circle");

  return (
    <IconProvider icons={icons}>
      <CSpace direction="column" align="flex-start" size={12}>
        <CSpace wrap align="center" size={12}>
          <CButton size="sm" onClick={() => setVisible(value => !value)}>
            {visible ? "Hide icon" : "Show icon"}
          </CButton>
          <span>Registered name</span>
          <CRadioGroup
            variant="button"
            size="sm"
            aria-label="Registered name"
            value={name}
            options={[
              { label: "Checked", value: "check-circle" },
              { label: "Closed", value: "close-circle" },
              { label: "Unregistered", value: "unregistered" },
            ]}
            onValueChange={next => { if (typeof next === "string") setName(next); }}
          />
        </CSpace>
        <Activity mode={visible ? "visible" : "hidden"}>
          <CSpace align="center" size={8}>
            <CIcon name={name} size={28} transition={240} aria-hidden="true" />
            <span>{name === "unregistered" ? "No icon registered" : name}</span>
          </CSpace>
        </Activity>
      </CSpace>
    </IconProvider>
  );
}
