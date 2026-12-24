export default function LineTypes() {
  return (
    <CTimeline aria-label="Milestone history">
      <CTimeline.Item label="2017-03-10" lineType="dashed">
        The first milestone
        <br />
        <CTypography.Text status="secondary" style={{ fontSize: 12, marginTop: 4 }}>This is a descriptive message</CTypography.Text>
      </CTimeline.Item>
      <CTimeline.Item label="2018-05-12" lineType="dashed">
        The second milestone
        <br />
        <CTypography.Text status="secondary" style={{ fontSize: 12, marginTop: 4 }}>This is a descriptive message</CTypography.Text>
      </CTimeline.Item>
      <CTimeline.Item label="2020-09-30" lineType="dashed">
        The third milestone
        <br />
        <CTypography.Text status="secondary" style={{ fontSize: 12, marginTop: 4 }}>This is a descriptive message</CTypography.Text>
      </CTimeline.Item>
    </CTimeline>
  );
}
