import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
export default function FormReadingPlaceholders() {
  const [readPretty, setReadPretty] = useState(true);
  const [emptyText, setEmptyText] = useState("");
  const [model, setModel] = useState({ account: "", code: "", nickname: "", quantity: "0" });
  function change(key: keyof typeof model, value: string | null) {
    setModel(previous => ({ ...previous, [key]: value ?? "" }));
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <>
        <label><input type="checkbox" checked={readPretty} onChange={event => setReadPretty(event.currentTarget.checked)} /> {"Reading mode"}</label>{" "}
        <label>{"Form placeholder"} <input value={emptyText} placeholder="—" onChange={event => setEmptyText(event.currentTarget.value)} /></label>
        <CForm model={model} layout="vertical" readPretty={readPretty} emptyText={emptyText || "—"}>
          <CForm.Item field="account" label={"Account"}>
            <CInput value={model.account} onValueChange={value => change("account", value)} />
          </CForm.Item>
          <CForm.Item field="code" label={"Code"} emptyText={"Code pending"}>
            <CInput value={model.code} onValueChange={value => change("code", value)} />
          </CForm.Item>
          <CForm.Item field="nickname" label={"Display name"}>
            <CInput emptyText={"No display name"} value={model.nickname} onValueChange={value => change("nickname", value)} />
          </CForm.Item>
          <CForm.Item field="quantity" label={"Quantity"}>
            <CInput type="number" value={model.quantity} onValueChange={value => change("quantity", value)} />
          </CForm.Item>
        </CForm>
      </>
    </CConfigProvider>
  );
}
