import { useState } from "react";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarFaIR from "@cedar-design/ui-react/locale/fa-IR";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";
import cedarZhCN from "@cedar-design/ui-react/locale/zh-CN";
import cedarZhTW from "@cedar-design/ui-react/locale/zh-TW";

const options = [
  { code: "zh-CN", label: "简体中文 (zh-CN)", pack: cedarZhCN },
  { code: "en-US", label: "English (en-US)", pack: cedarEnUS },
  { code: "zh-TW", label: "繁體中文 (zh-TW)", pack: cedarZhTW },
  { code: "ja-JP", label: "日本語 (ja-JP)", pack: cedarJaJP },
  { code: "fa-IR", label: "فارسی (fa-IR · RTL)", pack: cedarFaIR },
] as const;

export default function LocaleSwitchDemo() {
  const [activeCode, setActiveCode] = useState<(typeof options)[number]["code"]>("zh-CN");
  const activePack = options.find((item) => item.code === activeCode)?.pack ?? cedarZhCN;
  const activeDir = activeCode === "fa-IR" ? "rtl" : "ltr";

  return (
    <CSpace direction="column" block>
      <CSpace wrap>
        {options.map((item) => (
          <CButton
            key={item.code}
            size="sm"
            status={activeCode === item.code ? "primary" : "default"}
            variant={activeCode === item.code ? "default" : "outline"}
            aria-pressed={activeCode === item.code}
            onClick={() => setActiveCode(item.code)}
          >
            {item.label}
          </CButton>
        ))}
      </CSpace>

      <CConfigProvider locale={activePack} dir={activeDir}>
        <CSpace direction="column" block>
          <CAlert closable status="info">
            当前子树语言：{activeCode}（阅读方向：{activeDir.toUpperCase()}），仅作用于此容器内部组件。
          </CAlert>
          <CDate defaultValue="2026-04-08" />
          <CPagination total={86} showTotal showJumper showPageSize />
          <CEmpty />
        </CSpace>
      </CConfigProvider>
    </CSpace>
  );
}
