import { useState } from "react";
import type { FieldDecoratorLoadingMode } from "@cedar-design/ui-react/field-decorator";

export default function SharedFieldLoading() {
  const [busy, setBusy] = useState(true);
  const [mode, setMode] = useState<FieldDecoratorLoadingMode>("line");
  const [text, setText] = useState("加载时仍可编辑");
  return (
    <CSpace direction="column" size={16}>
      <CSpace>
        <CSwitch value={busy} onValueChange={(next) => setBusy(next === true)} />
        加载状态
      </CSpace>
      <CRadioGroup
        value={mode}
        onValueChange={(next) => setMode(next === "default" ? "default" : "line")}
        options={["default", "line"]}
        variant="enclosed"
        aria-label="字段加载布局"
      />
      <CForm layout="vertical">
        <CFormItem label="文本">
          <CInput
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </CFormItem>
        <CFormItem label="多行文本">
          <CTextarea
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </CFormItem>
        <CFormItem label="选择">
          <CSelect
            editMode="direct"
            options={[{ label: "选项", value: "a" }]}
            loading={busy}
            loadingMode={mode}
          />
        </CFormItem>
        <CFormItem label="日期">
          <CDate editMode="direct" loading={busy} loadingMode={mode} />
        </CFormItem>
      </CForm>
      <p>
        加载展示由同一个 FieldDecorator 实现，不隐式禁用输入；需要禁止操作时单独设置 disabled 或 readOnly。
      </p>
    </CSpace>
  );
}
