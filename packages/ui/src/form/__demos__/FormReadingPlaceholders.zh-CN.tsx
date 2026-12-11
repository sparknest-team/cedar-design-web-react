import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
export default function FormReadingPlaceholders() {
  const [readPretty, setReadPretty] = useState(true);
  const [emptyText, setEmptyText] = useState("");
  const [model, setModel] = useState({ account: "", code: "", nickname: "", quantity: "0" });
  function change(key: keyof typeof model, value: string | null) {
    setModel(previous => ({ ...previous, [key]: value ?? "" }));
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <>
        <label><input type="checkbox" checked={readPretty} onChange={event => setReadPretty(event.currentTarget.checked)} /> {"阅读模式"}</label>{" "}
        <label>{"表单空值文案"} <input value={emptyText} placeholder="—" onChange={event => setEmptyText(event.currentTarget.value)} /></label>
        <CForm model={model} layout="vertical" readPretty={readPretty} emptyText={emptyText || "—"}>
          <CForm.Item field="account" label={"账号"}>
            <CInput value={model.account} onValueChange={value => change("account", value)} />
          </CForm.Item>
          <CForm.Item field="code" label={"编码"} emptyText={"编码待分配"}>
            <CInput value={model.code} onValueChange={value => change("code", value)} />
          </CForm.Item>
          <CForm.Item field="nickname" label={"显示名"}>
            <CInput emptyText={"暂无显示名"} value={model.nickname} onValueChange={value => change("nickname", value)} />
          </CForm.Item>
          <CForm.Item field="quantity" label={"数量"}>
            <CInput type="number" value={model.quantity} onValueChange={value => change("quantity", value)} />
          </CForm.Item>
        </CForm>
      </>
    </CConfigProvider>
  );
}
