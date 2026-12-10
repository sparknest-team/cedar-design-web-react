import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const initial = { a: "相同的已保存值", b: "相同的已保存值" };

export default function FormFieldIdentity() {
  const form = useRef<FormInstance>(null);
  const [field, setField] = useState<"a" | "b" | "">("a");
  const [model, setModel] = useState(initial);
  const [status, setStatus] = useState("");
  function bind(next: typeof field) {
    setField(next);
    setStatus("");
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <>
        <button type="button" disabled={field === "a"} onClick={() => bind("a")}>{"绑定 A"}</button>{" "}
        <button type="button" disabled={field === "b"} onClick={() => bind("b")}>{"绑定 B"}</button>{" "}
        <button type="button" disabled={!field} onClick={() => bind("")}>{"解绑字段"}</button>
        <CForm ref={form} model={model} layout="vertical" editMode="click"
          onModelChange={next => setModel({ a: String(next.a ?? ""), b: String(next.b ?? "") })}
          onSubmitSuccess={() => setStatus("已提交表单")}>
          <CForm.Item field={field} label={field ? "字段" + " " + field.toUpperCase() : "未绑定字段"}
            required rules={{ required: true, message: "请输入内容。" }} validateTrigger={[]}>
            <CInput value={field ? model[field] : ""} disabled={!field}
              onValueChange={value => { if (field) setModel(previous => ({ ...previous, [field]: value ?? "" })); }} />
          </CForm.Item>
          <button type="button" disabled={!field} onClick={() => form.current?.resetFields(field)}>{"重置当前字段"}</button>{" "}
          <button type="submit">{"提交表单"}</button>
        </CForm>
        <p role="status">{status}</p>
        <pre>{JSON.stringify(model)}</pre>
      </>
    </CConfigProvider>
  );
}
