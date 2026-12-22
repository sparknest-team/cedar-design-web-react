import { useState } from "react";

export default function DeliveryStop() {
  const [stop,setStop] = useState("港湾");
  const [alternates,setAlternates] = useState<string[]>(["港湾"]);
  return <section>
    <CSelect filterable
      renderClearIcon={({ buttonProps }) => <CButton {...buttonProps} size="xs" variant="text" aria-label="清空配送站点">×</CButton>} openTriggerTarget="icon" placeholder="选择配送站点" scrollbar={{type:"track",disableHorizontal:true}} aria-label="配送站点" value={stop} onValueChange={value => {
      if (typeof value === "string") setStop(value);
    }}>
      <CSelect.OptGroup label="沿海线路" renderLabel={() => <strong>沿海线路 · 2 站</strong>}>
        <CSelect.Option value="港湾" icon={<span aria-hidden="true">⚓</span>} suffix={<small>轮渡</small>}>港湾</CSelect.Option>
        <CSelect.Option value="码头">码头</CSelect.Option>
      </CSelect.OptGroup>
    </CSelect>
    <output aria-label="已选站点">{stop}</output>
    <CSelect editMode="dblclick" multiple aria-label="编辑备选站点" value={alternates}
      options={["港湾","码头"]} onValueChange={value => {
        if (Array.isArray(value)) setAlternates(value.filter((item): item is string => typeof item === "string"));
      }}/>
    <output aria-label="已确认备选站点">{alternates.join(" · ")}</output>
  </section>;
}
