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
            {visible ? "隐藏图标" : "显示图标"}
          </CButton>
          <span>注册名称</span>
          <CRadioGroup
            variant="button"
            size="sm"
            aria-label="注册名称"
            value={name}
            options={[
              { label: "已确认", value: "check-circle" },
              { label: "已关闭", value: "close-circle" },
              { label: "未注册", value: "unregistered" },
            ]}
            onValueChange={next => { if (typeof next === "string") setName(next); }}
          />
        </CSpace>
        <Activity mode={visible ? "visible" : "hidden"}>
          <CSpace align="center" size={8}>
            <CIcon name={name} size={28} transition={240} aria-hidden="true" />
            <span>{name === "unregistered" ? "没有注册该图标" : name}</span>
          </CSpace>
        </Activity>
      </CSpace>
    </IconProvider>
  );
}
