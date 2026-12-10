import { useRef, useState } from "react";
import type { NavMenuInstance, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const destinations: NavMenuOption[] = [
  { key: "head", label: "首个站点" },
  ...Array.from({ length: 18 }, (_, index) => ({
    key: `stop-${index}`,
    label: `站点 ${index + 1}`,
  })),
  { key: "tail", label: "末尾站点" },
];

export default function NavMenuScrollLifecycle() {
  const navigation = useRef<NavMenuInstance>(null);
  const [disabled, setDisabled] = useState(false);
  const [message, setMessage] = useState("");

  async function moveToTail() {
    await Promise.all([
      navigation.current?.scrollTo("head"),
      navigation.current?.scrollTo("tail"),
    ]);
    setMessage("滚动请求已结束");
  }

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <CSpace wrap>
        <CButton size="sm" disabled={disabled} onClick={moveToTail}>
          请求首站和末站
        </CButton>
        <CButton
          size="sm"
          disabled={disabled}
          onClick={async () => {
            const pending = navigation.current?.scrollTo("head");
            setDisabled(true);
            await pending;
            setMessage("导航已禁用");
          }}
        >
          请求首站并禁用
        </CButton>
        <CButton size="sm" disabled={!disabled} onClick={() => setDisabled(false)}>
          启用导航
        </CButton>
      </CSpace>
      <div style={{ maxHeight: 190, overflow: "auto", border: "1px solid var(--c-color-border-2)" }}>
        <CNavMenu
          ref={navigation}
          aria-label="配送站点导航"
          disabled={disabled}
          options={destinations}
          defaultValue="head"
        />
      </div>
      {message && <p style={{ margin: 0 }}>{message}</p>}
    </div>
  );
}
