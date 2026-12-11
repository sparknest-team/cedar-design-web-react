import { useId, useState } from "react";

export default function FormDecoration() {
  const demoId = useId();
  const [model, setModel] = useState({ name: "", notes: "" });

  return (
    <CForm model={model} layout="vertical">
      <CFormItem
        field="name"
        label="公开名称"
        required
        showColon
        tooltip="名称将展示在个人主页。"
        htmlFor={`${demoId}-name`}
      >
        <CInput
          id={`${demoId}-name`}
          value={model.name}
          placeholder="输入公开名称"
          onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
        />
      </CFormItem>
      <CFormItem
        field="notes"
        labelComponent="div"
        contentFlex={false}
        label={<span id={`${demoId}-notes-label`}>备注</span>}
      >
        <div style={{ display: "grid", gap: 8 }}>
          <CInput
            aria-labelledby={`${demoId}-notes-label`}
            value={model.notes}
            placeholder="支持自定义内容布局"
            onValueChange={notes => setModel(previous => ({ ...previous, notes: notes ?? "" }))}
          />
          <small>contentFlex=false 后由业务自行布局。</small>
        </div>
      </CFormItem>
    </CForm>
  );
}
