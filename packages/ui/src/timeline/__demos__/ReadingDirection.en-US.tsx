import { useState } from "react";

export default function ReadingDirection() {
  const [horizontal, setHorizontal] = useState(false);
  const [relative, setRelative] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [rtl, setRtl] = useState(false);
  return (
    <section>
      <fieldset style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <legend>Layout options</legend>
        <CCheckbox checked={horizontal} onChange={value => setHorizontal(value === true)}>Horizontal layout</CCheckbox>
        <CCheckbox checked={relative} onChange={value => setRelative(value === true)}>Labels opposite content</CCheckbox>
        <CCheckbox checked={reverse} onChange={value => setReverse(value === true)}>Reverse order</CCheckbox>
        <CCheckbox checked={rtl} onChange={value => setRtl(value === true)}>Read from right to left</CCheckbox>
      </fieldset>
      <CTimeline aria-label="Delivery history" dir={rtl ? "rtl" : "ltr"} orientation={horizontal ? "horizontal" : "vertical"}
        labelPosition={relative ? "relative" : "same"} reverse={reverse}>
        <CTimeline.Item label="09:00">Order confirmed</CTimeline.Item>
        <CTimeline.Item label="11:30">Parcel dispatched</CTimeline.Item>
        <CTimeline.Item label="15:00">Parcel delivered</CTimeline.Item>
      </CTimeline>
    </section>
  );
}
