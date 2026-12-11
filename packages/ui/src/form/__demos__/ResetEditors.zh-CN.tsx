import { useId, useState } from "react";

export default function ResetEditors() {
  const id = useId();
  const [model, setModel] = useState({ route: "北区", depot: "港口站" });
  const [submitted, setSubmitted] = useState("");

  return <div>
    <CForm id={id} layout="vertical" model={model} onModelChange={next => {
      setModel({ route: String(next.route ?? ""), depot: String(next.depot ?? "") });
    }} onSubmitSuccess={values => { setSubmitted(String(values.depot ?? "")); }}
      onSubmitFailed={({ errors }) => setSubmitted(Object.values(errors)[0]?.message ?? "")}
      onReset={() => setSubmitted("")}>
      <CForm.Item field="route" label="配送线路" required>
        <CInput value={model.route} onValueChange={route => setModel(previous => ({...previous, route: route ?? ""}))} />
      </CForm.Item>
      <CForm.Item field="depot" label="配送站点" required>
        <CInput editMode="click" value={model.depot} onValueChange={depot => setModel(previous => ({...previous, depot: depot ?? ""}))} />
      </CForm.Item>
    </CForm>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <button type="submit" form={id}>提交表单</button>
      <button type="reset" form={id}>重置表单</button>
    </div>
    <output aria-label="当前模型">{JSON.stringify(model)}</output>
    <p role="status">{submitted}</p>
  </div>;
}
