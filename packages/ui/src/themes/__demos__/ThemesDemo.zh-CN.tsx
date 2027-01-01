import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Brand = "default" | "firefly";

export default function ThemesDemo() {
  const [brand, setBrand] = useState<Brand>("default");
  const [dark, setDark] = useState(false);
  const [notify, setNotify] = useState(true);
  const mode = dark ? "dark" : "light";

  return (
    <CSpace direction="column" block size={12}>
      <CSpace wrap align="center" size={12}>
        <CRadioGroup
          aria-label="品牌预设"
          variant="enclosed"
          size="sm"
          value={brand}
          options={[
            { label: "默认青绿", value: "default" },
            { label: "Firefly 萤火虫", value: "firefly" },
          ]}
          onChange={next => setBrand(next === "firefly" ? "firefly" : "default")}
        />
        <CCheckbox checked={dark} onChange={next => setDark(next === true)}>
          暗色模式
        </CCheckbox>
      </CSpace>

      <CThemeProvider
        theme={Themes[brand][mode]}
        tag="section"
        style={{
          padding: 16,
          borderRadius: "var(--c-sys-radius-md)",
          color: "var(--c-sys-color-content-primary)",
          background: "var(--c-sys-color-surface-page)",
          border: "1px solid var(--c-sys-color-border-default)",
        }}
      >
        <div style={{ marginBottom: 6, fontWeight: 600, color: "var(--c-sys-color-content-primary)" }}>
          内置品牌与亮暗预设预览
        </div>
        <div style={{ marginBottom: 14, fontSize: 13, color: "var(--c-sys-color-content-secondary)" }}>
          主行动按钮、辅助操作、选中态与语义文字均随 ThemeProvider 的预设边界自动联动。
        </div>
        <CSpace wrap align="center" size={10}>
          <CButton status="primary">主行动</CButton>
          <CButton status="secondary">次级操作</CButton>
          <CButton status="tertiary">辅助强调</CButton>
          <CTag status="primary" variant="tonal">
            品牌标签
          </CTag>
          <CSwitch value={notify} aria-label="开启通知" onChange={next => setNotify(next === true)} />
        </CSpace>
      </CThemeProvider>
    </CSpace>
  );
}
