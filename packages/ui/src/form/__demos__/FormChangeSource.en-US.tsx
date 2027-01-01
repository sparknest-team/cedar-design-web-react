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
    input: "Draft",
    textarea: "Notes",
    number: 1,
    toggle: false,
  });
  const [changes, setChanges] = useState<ChangeEntry[]>([]);

  function record(field: string, value: unknown, event?: { type?: string }) {
    setChanges(previous => [{ field, value, source: event?.type || "programmatic" }, ...previous]);
  }

  return (
    <section>
      <p>Open a field, edit and save to inspect its confirmation source.</p>
      <CSpace direction="column" align="stretch" size={12}>
        <CInput
          value={model.input}
          editMode="click"
          onChange={(value, event) => {
          { const input = value; setModel(previous => ({ ...previous, input: input ?? "" })); }
          record("input", value, event);
        }}
        />
        <CTextarea
          value={model.textarea}
          editMode="click"
          onChange={(value, event) => {
          { const textarea = value; setModel(previous => ({ ...previous, textarea: textarea ?? "" })); }
          record("textarea", value, event);
        }}
        />
        <CInputNumber
          value={model.number}
          editMode="click"
          onChange={(value, event) => {
          { const number = value; setModel(previous => ({ ...previous, number })); }
          record("number", value, event);
        }}
        />
        <CSwitch
          value={model.toggle}
          editMode="click"
          onChange={(value, event) => {
          { const toggle = value; setModel(previous => ({ ...previous, toggle: toggle === true })); }
          record("switch", value, event);
        }}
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
