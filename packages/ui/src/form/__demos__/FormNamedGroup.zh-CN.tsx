import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
export default function FormNamedGroup() {
  const [phone, setPhone] = useState(false);
  const [model, setModel] = useState({ email: "", phone: "" });
  return (
    <CConfigProvider locale={cedarZhCN}>
      <>
        <label><input type="checkbox" checked={phone} onChange={event => setPhone(event.currentTarget.checked)} /> {"添加电话字段"}</label>
        <CForm model={model} layout="vertical">
          <CForm.Item label={"发货联系人"}>
            <CForm.Item noStyle field="email">
              <CInput type="email" aria-label={phone ? "电子邮箱" : undefined} value={model.email}
                onValueChange={email => setModel(previous => ({ ...previous, email: email ?? "" }))} />
            </CForm.Item>
            {phone && <CForm.Item noStyle field="phone">
              <CInput type="tel" aria-label={"电话号码"} value={model.phone}
                onValueChange={value => setModel(previous => ({ ...previous, phone: value ?? "" }))} />
            </CForm.Item>}
          </CForm.Item>
        </CForm>
      </>
    </CConfigProvider>
  );
}
