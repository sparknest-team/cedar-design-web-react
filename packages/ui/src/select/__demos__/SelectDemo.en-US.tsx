import { useState } from "react";

export default function DeliveryStop() {
  const [stop,setStop] = useState("Harbor");
  const [alternates,setAlternates] = useState<string[]>(["Harbor"]);
  return <section>
    <CSelect filterable
      renderClearIcon={({ buttonProps }) => <CButton {...buttonProps} size="xs" variant="text" aria-label="Clear delivery stop">×</CButton>} openTriggerTarget="icon" placeholder="Choose a delivery stop" scrollbar={{type:"track",disableHorizontal:true}} aria-label="Delivery stop" value={stop} onValueChange={value => {
      if (typeof value === "string") setStop(value);
    }}>
      <CSelect.OptGroup label="Coastal route" renderLabel={() => <strong>Coastal route · 2 stops</strong>}>
        <CSelect.Option value="Harbor" icon={<span aria-hidden="true">⚓</span>} suffix={<small>Ferry</small>}>Harbor</CSelect.Option>
        <CSelect.Option value="Pier">Pier</CSelect.Option>
      </CSelect.OptGroup>
    </CSelect>
    <output aria-label="Selected stop">{stop}</output>
    <CSelect editMode="dblclick" multiple aria-label="Edit alternate stops" value={alternates}
      options={["Harbor","Pier"]} onValueChange={value => {
        if (Array.isArray(value)) setAlternates(value.filter((item): item is string => typeof item === "string"));
      }}/>
    <output aria-label="Confirmed alternate stops">{alternates.join(" · ")}</output>
  </section>;
}
