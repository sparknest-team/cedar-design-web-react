import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
export default function FormDeferredInheritance() {
  const [deferred, setDeferred] = useState(true);
  const [model, setModel] = useState({ carrier: "北区物流", region: "东区" });
  return (
    <CConfigProvider locale={cedarZhCN}>
      <>
        <label><input type="checkbox" checked={deferred} onChange={event => setDeferred(event.currentTarget.checked)} /> {"弹层确认后保存"}</label>
        <CForm model={model} layout="vertical" editMode={deferred ? "click" : "direct"}>
          <CForm.Item label={"承运商"} field="carrier">
            <CInput value={model.carrier} onValueChange={carrier => setModel(previous => ({ ...previous, carrier: carrier ?? "" }))} />
          </CForm.Item>
          <CForm.Item label={"配送区域"} field="region">
            <CInput editMode="direct" value={model.region} onValueChange={region => setModel(previous => ({ ...previous, region: region ?? "" }))} />
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model)}</pre>
      </>
    </CConfigProvider>
  );
}
