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
      <CTimeline aria-label="里程碑时间轴" style={{ marginRight: 40 }}>
        <CTimeline.Item label="2020-04-12" dotColor="#00B42A">第一个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-05-17">第二个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dot={<CIconClockCircle style={{ fontSize: 12, color: "#F53F3F" }} />}>第三个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dotColor="var(--c-sys-color-fill-strong)">第三个里程碑</CTimeline.Item>
      </CTimeline>
      <CTimeline aria-label="里程碑时间轴" style={{ marginRight: 40 }}>
        <CTimeline.Item label="2020-04-12" dot={<CIconCheck style={checkStyle} />}>第一个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-05-17" dot={<CIconCheck style={checkStyle} />} />
        <CTimeline.Item label="2020-06-22">第三个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dotColor="var(--c-sys-color-fill-strong)">第三个里程碑</CTimeline.Item>
      </CTimeline>
      <CTimeline aria-label="里程碑时间轴">
        <CTimeline.Item label="2020-04-12">第一个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-05-17" dotColor="var(--c-sys-color-fill-strong)">第二个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-06-22" dotColor="var(--c-sys-color-fill-strong)">第三个里程碑</CTimeline.Item>
      </CTimeline>
    </div>
  );
}
