import { useState } from "react";

export default function ReadingDirection() {
  const [horizontal, setHorizontal] = useState(false);
  const [relative, setRelative] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [rtl, setRtl] = useState(false);
  return (
    <section>
      <fieldset style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <legend>布局选项</legend>
        <CCheckbox checked={horizontal} onChange={value => setHorizontal(value === true)}>水平排列</CCheckbox>
        <CCheckbox checked={relative} onChange={value => setRelative(value === true)}>标签与正文分列</CCheckbox>
        <CCheckbox checked={reverse} onChange={value => setReverse(value === true)}>倒序展示</CCheckbox>
        <CCheckbox checked={rtl} onChange={value => setRtl(value === true)}>从右向左阅读</CCheckbox>
      </fieldset>
      <CTimeline aria-label="配送记录" dir={rtl ? "rtl" : "ltr"} orientation={horizontal ? "horizontal" : "vertical"}
        labelPosition={relative ? "relative" : "same"} reverse={reverse}>
        <CTimeline.Item label="09:00">订单已确认</CTimeline.Item>
        <CTimeline.Item label="11:30">包裹已发出</CTimeline.Item>
        <CTimeline.Item label="15:00">包裹已送达</CTimeline.Item>
      </CTimeline>
    </section>
  );
}
