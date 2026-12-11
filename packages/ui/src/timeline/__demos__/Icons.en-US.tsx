export default function Icons() {
  return (
    <CTimeline aria-label="Milestone history">
      <CTimeline.Item label="2017-03-10" dotColor="#00B42A">The first milestone</CTimeline.Item>
      <CTimeline.Item label="2018-05-22">The second milestone</CTimeline.Item>
      <CTimeline.Item label="2020-06-22" dotColor="#F53F3F">
        The third milestone
        <CIconExclamationCircleFill style={{ color: "#F53F3F", fontSize: 12, marginLeft: 4 }} />
      </CTimeline.Item>
      <CTimeline.Item label="2020-09-30" dotColor="#C9CDD4">The fourth milestone</CTimeline.Item>
    </CTimeline>
  );
}
