import { type ComponentRef, useRef, useState } from "react";

const modeOptions = [
  { value: "direct", label: "直接输入" },
  { value: "click", label: "弹层编辑" },
];

export default function SwitchingCodeEditor() {
  const [mode, setMode] = useState<"direct" | "click">("direct");
  const [accept, setAccept] = useState(true);
  const [value, setValue] = useState<string | null>("12");
  const [finished, setFinished] = useState(0);
  const handle = useRef<ComponentRef<typeof CVerificationCode> | null>(null);
  const retained = useRef<ComponentRef<typeof CVerificationCode> | null>(null);
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CSpace align="center" size={6}>
          <span>编辑模式</span>
          <CSelect
            aria-label="编辑模式"
            value={mode}
            options={modeOptions}
            clearable={false}
            style={{ width: 120 }}
            onValueChange={(next) => setMode(next === "click" ? "click" : "direct")}
          />
        </CSpace>
        <CCheckbox checked={accept} onValueChange={(next) => setAccept(next === true)}>
          接受更新
        </CCheckbox>
      </CSpace>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => { retained.current = handle.current; }}>
          保留句柄
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => retained.current?.focus(1)}>
          聚焦第二格
        </CButton>
      </CSpace>
      <CVerificationCode
        ref={handle}
        aria-label="取件凭证"
        length={4}
        editMode={mode}
        value={value}
        beforeCommit={() => accept}
        onValueChange={(next) => {
          if (accept) setValue(next);
        }}
        onFinish={() => setFinished((count) => count + 1)}
      />
      <output>已保存 {JSON.stringify(value)} · 完成次数 {finished}</output>
    </CSpace>
  );
}
