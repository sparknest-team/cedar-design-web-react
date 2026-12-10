import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const initial = { a: "Shared saved value", b: "Shared saved value" };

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
    <CConfigProvider locale={cedarEnUS}>
      <>
        <button type="button" disabled={field === "a"} onClick={() => bind("a")}>{"Bind A"}</button>{" "}
        <button type="button" disabled={field === "b"} onClick={() => bind("b")}>{"Bind B"}</button>{" "}
        <button type="button" disabled={!field} onClick={() => bind("")}>{"Unbind field"}</button>
        <CForm ref={form} model={model} layout="vertical" editMode="click"
          onModelChange={next => setModel({ a: String(next.a ?? ""), b: String(next.b ?? "") })}
          onSubmitSuccess={() => setStatus("Form submitted")}>
          <CForm.Item field={field} label={field ? "Field" + " " + field.toUpperCase() : "Unbound field"}
            required rules={{ required: true, message: "Enter a value." }} validateTrigger={[]}>
            <CInput value={field ? model[field] : ""} disabled={!field}
              onValueChange={value => { if (field) setModel(previous => ({ ...previous, [field]: value ?? "" })); }} />
          </CForm.Item>
          <button type="button" disabled={!field} onClick={() => form.current?.resetFields(field)}>{"Reset current field"}</button>{" "}
          <button type="submit">{"Submit form"}</button>
        </CForm>
        <p role="status">{status}</p>
        <pre>{JSON.stringify(model)}</pre>
      </>
    </CConfigProvider>
  );
}
