export default function Icons() {
  return (
    <CTimeline aria-label="里程碑时间轴">
      <CTimeline.Item label="2017-03-10" dotColor="#00B42A">第一个里程碑</CTimeline.Item>
      <CTimeline.Item label="2018-05-22">第二个里程碑</CTimeline.Item>
      <CTimeline.Item label="2020-06-22" dotColor="#F53F3F">
        第三个里程碑
        <CIconExclamationCircleFill style={{ color: "#F53F3F", fontSize: 12, marginLeft: 4 }} />
      </CTimeline.Item>
      <CTimeline.Item label="2020-09-30" dotColor="#C9CDD4">第四个里程碑</CTimeline.Item>
    </CTimeline>
  );
}
