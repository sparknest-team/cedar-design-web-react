import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "全部分类" },
  { key: "design", label: "设计" },
  { key: "development", label: "开发" },
];

export default function ItemLabelShared() {
  const [activeItem, setActiveItem] = useState<NavMenuKey | null>(null);
  const [automatic, setAutomatic] = useState<NavMenuKey | null>(null);
  const [fixed, setFixed] = useState<NavMenuKey | null>(null);
  const [manual, setManual] = useState<NavMenuKey | null>(null);
  const [manualLabel, setManualLabel] = useState("手动标题");
  const [appliedValue, setAppliedValue] = useState<NavMenuKey | null>(null);

  const automaticLabel = String(options.find((option) => option.key === automatic)?.label ?? "未选择");
  const fixedLabel = String(options.find((option) => option.key === fixed)?.label ?? "未选择");
  const selectedLabel = String(options.find((option) => option.key === manual)?.label ?? "未选择");
  const pending = manual !== appliedValue;

  function applyLabel() {
    if (manual === null) return;
    setManualLabel(`当前：${selectedLabel}`);
    setAppliedValue(manual);
  }

  function reset() {
    setManual(null);
    setAppliedValue(null);
    setManualLabel("手动标题");
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        minWidth: 0,
        gap: 16,
        minHeight: 220,
      }}
    >
      <CNavMenu
        aria-label="统一激活标题策略"
        activeItem={activeItem}
        onActiveItemChange={setActiveItem}
        mode="horizontal"
      >
        <CNavMenuItem
          value={automatic}
          onValueChange={setAutomatic}
          name="automatic"
          label="自动标题"
          options={options}
        />
        <CNavMenuItem value={fixed} onValueChange={setFixed} name="fixed" options={options}>
          <span className="c-nav-menu__label">固定标题</span>
          <span aria-hidden="true" className="c-nav-menu__arrow">
            ⌄
          </span>
        </CNavMenuItem>
        <CNavMenuItem value={manual} onValueChange={setManual} name="manual" options={options}>
          <span className="c-nav-menu__label">{manualLabel}</span>
          <span aria-hidden="true" className="c-nav-menu__arrow">
            ⌄
          </span>
        </CNavMenuItem>
      </CNavMenu>

      <div style={{ display: "grid", gap: 8 }} aria-live="polite">
        <p style={{ margin: 0 }}>
          <strong>自动标题：</strong>选择后入口直接显示“{automaticLabel}”。
        </p>
        <p style={{ margin: 0 }}>
          <strong>固定标题：</strong>入口始终显示“固定标题”，当前选择“{fixedLabel}”。
        </p>
        <p style={{ margin: 0 }}>
          <strong>手动标题：</strong>当前选择“{selectedLabel}”，入口显示“{manualLabel}”。
          {pending && <span> 选择尚未应用到标题。</span>}
        </p>
      </div>

      <CSpace wrap>
        <CButton disabled={!pending || manual === null} onClick={applyLabel}>
          {pending ? `应用手动标题：${selectedLabel}` : "手动标题已同步"}
        </CButton>
        <CButton onClick={reset}>重置手动标题</CButton>
      </CSpace>

      <p style={{ margin: 0, color: "var(--c-sys-color-content-tertiary)" }}>
        当前激活入口：{activeItem ?? "暂无"}。打开入口不会激活，选择叶子节点后才会统一切换高亮；各面板内部数据仍各自保留。
      </p>
    </div>
  );
}
