import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
export default function FormNamedGroup() {
  const [phone, setPhone] = useState(false);
  const [model, setModel] = useState({ email: "", phone: "" });
  return (
    <CConfigProvider locale={cedarEnUS}>
      <>
        <label><input type="checkbox" checked={phone} onChange={event => setPhone(event.currentTarget.checked)} /> {"Add telephone field"}</label>
        <CForm model={model} layout="vertical">
          <CForm.Item label={"Dispatch contact"}>
            <CForm.Item noStyle field="email">
              <CInput type="email" aria-label={phone ? "Email address" : undefined} value={model.email}
                onValueChange={email => setModel(previous => ({ ...previous, email: email ?? "" }))} />
            </CForm.Item>
            {phone && <CForm.Item noStyle field="phone">
              <CInput type="tel" aria-label={"Telephone number"} value={model.phone}
                onValueChange={value => setModel(previous => ({ ...previous, phone: value ?? "" }))} />
            </CForm.Item>}
          </CForm.Item>
        </CForm>
      </>
    </CConfigProvider>
  );
}
