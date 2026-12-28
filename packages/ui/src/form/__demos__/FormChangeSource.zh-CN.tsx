import { useState } from "react";
import type { InputNumberValue } from "@cedar-design/ui-react/input-number";

interface ChangeEntry {
  field: string;
  value: unknown;
  source: string;
}

export default function FormChangeSource() {
  const [model, setModel] = useState<{
    input: string;
    textarea: string;
    number: InputNumberValue;
    toggle: boolean;
  }>({
    input: "草稿",
    textarea: "备注",
    number: 1,
    toggle: false,
  });
  const [changes, setChanges] = useState<ChangeEntry[]>([]);

  function record(field: string, value: unknown, event?: { type?: string }) {
    setChanges(previous => [{ field, value, source: event?.type || "programmatic" }, ...previous]);
  }

  return (
    <section>
      <p>打开字段、修改并保存，下方显示真实确认事件。</p>
      <CSpace direction="column" align="stretch" size={12}>
        <CInput
          value={model.input}
          editMode="click"
          onValueChange={input => setModel(previous => ({ ...previous, input: input ?? "" }))}
          onChange={(value, event) => record("input", value, event)}
        />
        <CTextarea
          value={model.textarea}
          editMode="click"
          onValueChange={textarea => setModel(previous => ({ ...previous, textarea: textarea ?? "" }))}
          onChange={(value, event) => record("textarea", value, event)}
        />
        <CInputNumber
          value={model.number}
          editMode="click"
          onValueChange={number => setModel(previous => ({ ...previous, number }))}
          onChange={(value, event) => record("number", value, event)}
        />
        <CSwitch
          value={model.toggle}
          editMode="click"
          onValueChange={toggle => setModel(previous => ({ ...previous, toggle: toggle === true }))}
          onChange={(value, event) => record("switch", value, event)}
        />
      </CSpace>
      <pre
        role="status"
        style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: "12px 0 0", padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}
      >
        {JSON.stringify(changes, null, 2)}
      </pre>
    </section>
  );
}
