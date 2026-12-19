import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { SelectProps } from "@cedar-design/ui-react/select";

const modeOptions = [
  { label: "direct", value: "direct" },
  { label: "click", value: "click" },
  { label: "dblclick", value: "dblclick" },
];

const deviceOptions = [
  { value: 1, label: "研发设备" },
  { value: 2, label: "设计设备" },
  { value: 3, label: "运营设备" },
];

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-color-fill-1)",
  color: "var(--c-color-text-2)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormFieldPresentation() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [readPretty, setReadPretty] = useState(false);
  const [status, setStatus] = useState("");
  const [form, setForm] = useState<{
    name: string;
    deviceIds: number[];
    note: string;
    summary: string;
  }>({
    name: "默认可直接编辑",
    deviceIds: [2],
    note: "此项始终直接编辑",
    summary: "只读展示",
  });

  const presentationHint = readPretty
    ? "只展示已保存的值；下方“单项覆盖 direct”通过 readPretty=false 保持可编辑。"
    : editMode === "direct"
      ? "直接编辑，即时更新下方模型；选择设备无需额外确认。"
      : "按展示方式进入编辑；确认才更新下方模型，取消不保存本次修改。";

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <CFormItem layout="vertical" size="sm" label="Form 展示方式">
        <CRadioGroup
          aria-label="Form 展示方式"
          value={editMode}
          options={modeOptions}
          variant="enclosed"
          size="sm"
          onValueChange={value => {
            if (value === "direct" || value === "click" || value === "dblclick") setEditMode(value);
          }}
        />
      </CFormItem>
      <CSpace wrap>
        <CCheckbox checked={readPretty} onValueChange={checked => setReadPretty(checked === true)}>
          纯阅读 readPretty
        </CCheckbox>
      </CSpace>
      <p>
        {presentationHint}
        <br />
        最多选择 3 个设备；支持搜索过滤选项。
      </p>
      <CForm
        model={form}
        editMode={editMode}
        readPretty={readPretty}
        onModelChange={next => setForm({
          name: String(next.name ?? ""),
          deviceIds: Array.isArray(next.deviceIds) ? next.deviceIds.filter((item): item is number => typeof item === "number") : [],
          note: String(next.note ?? ""),
          summary: String(next.summary ?? ""),
        })}
        onSubmitSuccess={() => setStatus("表单已提交")}
        onSubmitFailed={() => setStatus("请完成当前编辑或修正校验错误")}
      >
        <CFormItem field="name" label="名称" rules={[{ required: true, message: "名称不能为空" }]}>
          <CInput
            value={form.name}
            placeholder="请输入名称"
            clearable
            onValueChange={name => setForm(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="deviceIds" label="设备" rules={[{ type: "array", required: true, message: "请选择设备" }]}>
          <CSelect
            value={form.deviceIds as SelectProps["value"]}
            options={deviceOptions}
            multiple
            filterable
            limit={3}
            placeholder="搜索设备"
            onValueChange={deviceIds =>
              setForm(previous => ({
                ...previous,
                deviceIds: Array.isArray(deviceIds) ? deviceIds.filter((item): item is number => typeof item === "number") : [],
              }))
            }
          />
        </CFormItem>
        <CFormItem field="note" label="单项覆盖 direct" editMode="direct" readPretty={false}>
          <CInput
            value={form.note}
            onValueChange={note => setForm(previous => ({ ...previous, note: note ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="summary" label="固定 readPretty" readPretty>
          <CInput
            value={form.summary}
            onValueChange={summary => setForm(previous => ({ ...previous, summary: summary ?? "" }))}
          />
        </CFormItem>
        <CButton htmlType="submit">提交表单</CButton>
      </CForm>
      <pre style={outputStyle} role="status">
        当前模型：{JSON.stringify(form)}
      </pre>
      {status && <p role="status">{status}</p>}
    </CSpace>
  );
}
