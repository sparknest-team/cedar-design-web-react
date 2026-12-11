export default function Labels() {
  return (
    <CTimeline aria-label="Milestone history">
      <CTimeline.Item label={<CTag icon={<CIconCheckCircleFill />}>Passed</CTag>}>
        Code Review
      </CTimeline.Item>
    </CTimeline>
  );
}
