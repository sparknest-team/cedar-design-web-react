export default function Modes() {
  return (
    <CRow justify="space-between">
      <CTimeline aria-label="Milestone history" mode="alternate" style={{ flex: 1 }}>
        <CTimeline.Item label="2017-03-10">The first milestone</CTimeline.Item>
        <CTimeline.Item label="2018-05-12">The second milestone</CTimeline.Item>
        <CTimeline.Item label="2020-09-30" contentPlacement="left">The third milestone</CTimeline.Item>
      </CTimeline>
      <CTimeline aria-label="Milestone history" mode="right" style={{ flex: 1 }}>
        <CTimeline.Item label="2017-03-10">The first milestone</CTimeline.Item>
        <CTimeline.Item label="2018-05-12">The second milestone</CTimeline.Item>
        <CTimeline.Item label="2020-09-30" contentPlacement="left">The third milestone</CTimeline.Item>
      </CTimeline>
    </CRow>
  );
}
