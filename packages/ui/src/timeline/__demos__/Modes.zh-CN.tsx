export default function Modes() {
  return (
    <CRow justify="space-between">
      <CTimeline aria-label="里程碑时间轴" mode="alternate" style={{ flex: 1 }}>
        <CTimeline.Item label="2017-03-10">第一个里程碑</CTimeline.Item>
        <CTimeline.Item label="2018-05-12">第二个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-09-30" contentPlacement="left">第三个里程碑</CTimeline.Item>
      </CTimeline>
      <CTimeline aria-label="里程碑时间轴" mode="right" style={{ flex: 1 }}>
        <CTimeline.Item label="2017-03-10">第一个里程碑</CTimeline.Item>
        <CTimeline.Item label="2018-05-12">第二个里程碑</CTimeline.Item>
        <CTimeline.Item label="2020-09-30" contentPlacement="left">第三个里程碑</CTimeline.Item>
      </CTimeline>
    </CRow>
  );
}
