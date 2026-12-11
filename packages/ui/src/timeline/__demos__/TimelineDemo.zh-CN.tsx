import { useState } from "react";

export default function TimelineDemo() {
  const [reverse, setReverse] = useState(false);
  return (
    <>
      <div style={{ marginBottom: 40 }}>
        <CTypography.Text style={{ verticalAlign: "middle", marginRight: 8 }}>倒序</CTypography.Text>{" "}
        <CRadio.Group aria-label="倒序" value={reverse} onChange={value => setReverse(value === true)} style={{ marginBottom: 30 }}>
          <CRadio value={false}>正序</CRadio>
          <CRadio value={true}>倒序</CRadio>
        </CRadio.Group>
      </div>
      <CTimeline aria-label="里程碑时间轴" reverse={reverse}>
        <CTimeline.Item label="2017-03-10">第一个里程碑</CTimeline.Item>
        <CTimeline.Item label="2018-05-12">第二个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-09-30">第三个里程碑</CTimeline.Item>
      </CTimeline>
    </>
  );
}
