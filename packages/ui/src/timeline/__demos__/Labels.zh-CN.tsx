export default function Labels() {
  return (
    <CTimeline aria-label="里程碑时间轴">
      <CTimeline.Item label={<CTag icon={<CIconCheckCircleFill />}>已通过</CTag>}>
        代码审查
      </CTimeline.Item>
    </CTimeline>
  );
}
