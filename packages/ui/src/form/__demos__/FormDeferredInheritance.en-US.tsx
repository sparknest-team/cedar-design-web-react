import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
export default function FormDeferredInheritance() {
  const [deferred, setDeferred] = useState(true);
  const [model, setModel] = useState({ carrier: "North Logistics", region: "East district" });
  return (
    <CConfigProvider locale={cedarEnUS}>
      <>
        <label><input type="checkbox" checked={deferred} onChange={event => setDeferred(event.currentTarget.checked)} /> {"Confirm changes in a popup"}</label>
        <CForm model={model} layout="vertical" editMode={deferred ? "click" : "direct"}>
          <CForm.Item label={"Carrier"} field="carrier">
            <CInput value={model.carrier} onValueChange={carrier => setModel(previous => ({ ...previous, carrier: carrier ?? "" }))} />
          </CForm.Item>
          <CForm.Item label={"Shipping region"} field="region">
            <CInput editMode="direct" value={model.region} onValueChange={region => setModel(previous => ({ ...previous, region: region ?? "" }))} />
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model)}</pre>
      </>
    </CConfigProvider>
  );
}
