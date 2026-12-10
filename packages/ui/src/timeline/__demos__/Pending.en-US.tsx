import { useState } from "react";

export default function Pending() {
  const [horizontal, setHorizontal] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [pending, setPending] = useState(false);
  const [customDot, setCustomDot] = useState(false);
  return (
    <>
      <CRow align="center" style={{ marginBottom: 24 }}>
        <CCheckbox checked={horizontal} onChange={value => setHorizontal(value === true)}>horizontal &nbsp; &nbsp;</CCheckbox>
        <CCheckbox checked={reverse} onChange={value => setReverse(value === true)}>reverse &nbsp; &nbsp;</CCheckbox>
        <CCheckbox checked={pending} onChange={value => setPending(value === true)}>pending &nbsp; &nbsp;</CCheckbox>
        <CCheckbox checked={customDot} onChange={value => setCustomDot(value === true)}>custom pendingDot</CCheckbox>
      </CRow>
      <CTimeline aria-label="Milestone history"
        orientation={horizontal ? "horizontal" : "vertical"}
        reverse={reverse}
        pending={pending && "This is a pending dot"}
        dot={customDot && <CIconFire style={{ color: "#e70a0a" }} />}
      >
        <CTimeline.Item label="2017-03-10" dotColor="#52C419">The first milestone</CTimeline.Item>
        <CTimeline.Item label="2018-05-12" dotColor="#F5222D">The second milestone</CTimeline.Item>
        <CTimeline.Item label="2020-09-30">The third milestone</CTimeline.Item>
      </CTimeline>
      <CTimeline pendingContent="Waiting for the next milestone" />
    </>
  );
}
