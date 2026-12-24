import { useState } from "react";
import type { FieldDecoratorLoadingMode } from "@cedar-design/ui-react/field-decorator";

export default function SharedFieldLoading() {
  const [busy, setBusy] = useState(true);
  const [mode, setMode] = useState<FieldDecoratorLoadingMode>("line");
  const [text, setText] = useState("Editable while loading");
  return (
    <CSpace direction="column" size={16}>
      <CSpace>
        <CSwitch value={busy} onValueChange={(next) => setBusy(next === true)} />
        Loading
      </CSpace>
      <CRadioGroup
        value={mode}
        onValueChange={(next) => setMode(next === "default" ? "default" : "line")}
        options={["default", "line"]}
        variant="enclosed"
        aria-label="Field loading layout"
      />
      <CForm layout="vertical">
        <CFormItem label="Item">
          <CInput
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </CFormItem>
        <CFormItem label="Multiline text">
          <CTextarea
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </CFormItem>
        <CFormItem label="Select">
          <CSelect
            editMode="direct"
            options={[{ label: "Item", value: "a" }]}
            loading={busy}
            loadingMode={mode}
          />
        </CFormItem>
        <CFormItem label="Date">
          <CDate editMode="direct" loading={busy} loadingMode={mode} />
        </CFormItem>
      </CForm>
      <p>
        The loading state uses the same FieldDecorator to control appearance independently. To disable interaction, set
        disabled or readOnly.
      </p>
    </CSpace>
  );
}
