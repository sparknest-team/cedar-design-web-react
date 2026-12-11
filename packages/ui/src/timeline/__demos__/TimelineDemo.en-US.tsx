import { useState } from "react";

export default function TimelineDemo() {
  const [reverse, setReverse] = useState(false);
  return (
    <>
      <div style={{ marginBottom: 40 }}>
        <CTypography.Text style={{ verticalAlign: "middle", marginRight: 8 }}>Reverse</CTypography.Text>{" "}
        <CRadio.Group aria-label="Reverse" value={reverse} onChange={value => setReverse(value === true)} style={{ marginBottom: 30 }}>
          <CRadio value={false}>No Reverse</CRadio>
          <CRadio value={true}>Reverse</CRadio>
        </CRadio.Group>
      </div>
      <CTimeline aria-label="Milestone history" reverse={reverse}>
        <CTimeline.Item label="2017-03-10">The first milestone</CTimeline.Item>
        <CTimeline.Item label="2018-05-12">The second milestone</CTimeline.Item>
        <CTimeline.Item label="2020-09-30">The third milestone</CTimeline.Item>
      </CTimeline>
    </>
  );
}
