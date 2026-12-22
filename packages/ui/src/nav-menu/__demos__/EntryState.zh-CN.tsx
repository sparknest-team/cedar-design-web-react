import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "数字零" },
  { key: "", label: "空字符串" },
  { key: "account", label: "账户" },
];

export default function EntryState() {
  const [value, setValue] = useState<NavMenuKey | null>(null);
  const [activeItem, setActiveItem] = useState<NavMenuKey | null>(null);
  const [highlight, setHighlight] = useState<boolean | undefined>(undefined);

  const highlightText = highlight === undefined ? "跟随业务 active" : String(highlight);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace wrap align="center">
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="强调模式"
          value={highlight === undefined ? "auto" : String(highlight)}
          options={[
            { label: "跟随业务状态", value: "auto" },
            { label: "强制强调", value: "true" },
            { label: "取消强调", value: "false" },
          ]}
          onValueChange={(next) =>
            setHighlight(next === "true" ? true : next === "false" ? false : undefined)
          }
        />
        <CButton size="sm" onClick={() => setValue(null)}>清空主值</CButton>
        <CButton size="sm" onClick={() => setValue("missing")}>设为未匹配值</CButton>
      </CSpace>
      <p>
        独立入口主值：{JSON.stringify(value)}；highlight：{highlightText}。
      </p>
      <CNavMenu aria-label="独立入口状态" mode="horizontal" style={{ width: "100%", minWidth: 0 }}>
        <CNavMenuItem
          value={value}
          onValueChange={setValue}
          options={options}
          highlight={highlight}
        >
          {({ active, open }) => (
            <>
              <span className="c-nav-menu__label">
                独立入口 active={String(active)} / open={String(open)}
              </span>
              <span aria-hidden="true" className="c-nav-menu__arrow">
                ⌄
              </span>
            </>
          )}
        </CNavMenuItem>
      </CNavMenu>
      <p>
        具名当前入口：{activeItem ?? "无"}。只打开面板不会改变 activeItem；选择叶子项后才切换。
      </p>
      <CNavMenu
        aria-label="具名入口状态"
        activeItem={activeItem}
        onActiveItemChange={setActiveItem}
        mode="horizontal"
        style={{ width: "100%", minWidth: 0 }}
      >
        <CNavMenuItem name="first" options={options}>
          {({ active, open }) => (
            <>
              <span className="c-nav-menu__label">
                入口一 active={String(active)} / open={String(open)}
              </span>
              <span aria-hidden="true" className="c-nav-menu__arrow">
                ⌄
              </span>
            </>
          )}
        </CNavMenuItem>
        <CNavMenuItem name="second" options={options}>
          {({ active, open }) => (
            <>
              <span className="c-nav-menu__label">
                入口二 active={String(active)} / open={String(open)}
              </span>
              <span aria-hidden="true" className="c-nav-menu__arrow">
                ⌄
              </span>
            </>
          )}
        </CNavMenuItem>
      </CNavMenu>
    </CSpace>
  );
}
