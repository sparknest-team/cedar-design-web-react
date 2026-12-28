const checkStyle = {
  fontSize: 12,
  padding: 2,
  boxSizing: "border-box",
  borderRadius: "50%",
  backgroundColor: "var(--c-color-primary-light-1)",
} as const;

export default function Dots() {
  return (
    <div style={{ display: "flex" }}>
      <CTimeline aria-label="Milestone history" style={{ marginRight: 40 }}>
        <CTimeline.Item label="2020-04-12" dotColor="#00B42A">The first milestone</CTimeline.Item>
        <CTimeline.Item label="2020-05-17">The second milestone</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dot={<CIconClockCircle style={{ fontSize: 12, color: "#F53F3F" }} />}>The third milestone</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dotColor="var(--c-sys-color-fill-strong)">The third milestone</CTimeline.Item>
      </CTimeline>
      <CTimeline aria-label="Milestone history" style={{ marginRight: 40 }}>
        <CTimeline.Item label="2020-04-12" dot={<CIconCheck style={checkStyle} />}>The first milestone</CTimeline.Item>
        <CTimeline.Item label="2020-05-17" dot={<CIconCheck style={checkStyle} />} />
        <CTimeline.Item label="2020-06-22">The third milestone</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dotColor="var(--c-sys-color-fill-strong)">The third milestone</CTimeline.Item>
      </CTimeline>
      <CTimeline aria-label="Milestone history">
        <CTimeline.Item label="2020-04-12">The first milestone</CTimeline.Item>
        <CTimeline.Item label="2020-05-17" dotColor="var(--c-sys-color-fill-strong)">The second milestone</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dotColor="var(--c-sys-color-fill-strong)">The third milestone</CTimeline.Item>
      </CTimeline>
    </div>
  );
}
