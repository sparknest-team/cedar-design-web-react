import { useId, useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

const panel = {
  padding: 12,
  background: "var(--c-sys-color-surface-page)",
  color: "var(--c-sys-color-content-primary)",
};

const boundaryOptions = [
  { label: "继承", value: "inherit" },
  { label: "浅色边界", value: "light" },
];

const destinationOptions = [
  { label: "独立容器", value: "separate" },
  { label: "body", value: "body" },
  { label: "原位", value: "inline" },
];

export default function ThemeNested() {
  const hostId = "theme-popup-" + useId().replace(/:/g, "");
  const [boundary, setBoundary] = useState<"inherit" | "light">("inherit");
  const [override, setOverride] = useState(true);
  const [destination, setDestination] = useState<"body" | "separate" | "inline">("separate");
  const [selected, setSelected] = useState("");
  const popupContainer = destination === "inline" ? false : destination === "separate" ? "#" + hostId : undefined;

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CSpace align="center" size={6}>
          <span>嵌套主题</span>
          <CSelect
            aria-label="嵌套主题"
            value={boundary}
            options={boundaryOptions}
            clearable={false}
            style={{ width: 120 }}
            onValueChange={(next) => setBoundary(next === "light" ? "light" : "inherit")}
          />
        </CSpace>
        <CSpace align="center" size={6}>
          <span>弹层位置</span>
          <CSelect
            aria-label="弹层位置"
            value={destination}
            options={destinationOptions}
            clearable={false}
            style={{ width: 120 }}
            onValueChange={(next) => {
              if (next === "body" || next === "separate" || next === "inline") setDestination(next);
            }}
          />
        </CSpace>
        <CCheckbox checked={override} onValueChange={(next) => setOverride(next === true)}>
          使用嵌套强调色
        </CCheckbox>
      </CSpace>
      <CThemeProvider theme={Themes.default.dark} styleVars={{ "--c-button-primary-color": "#00657f" }}
        tag="section" aria-label="外层主题" style={panel}>
        <p>深色品牌预设</p>
        <CThemeProvider theme={boundary === "inherit" ? undefined : "light"}
          styleVars={override ? { "--c-button-primary-color": "#8c3e75" } : null}
          tag="section" aria-label="嵌套预览" style={panel}>
          <CMenu trigger="click" popupContainer={popupContainer}
            options={[{ value: "review", label: "查看" }]}
            onSelect={() => setSelected("已选择查看")}>
            <CButton status="primary">主题菜单</CButton>
          </CMenu>
          <output aria-live="polite" style={{ marginInlineStart: 8 }}>{selected}</output>
        </CThemeProvider>
      </CThemeProvider>
      <div id={hostId} data-theme-demo-destination="" />
    </CSpace>
  );
}
