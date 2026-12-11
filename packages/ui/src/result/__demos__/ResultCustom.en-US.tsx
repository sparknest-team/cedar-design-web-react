export default function ResultCustom() {
  return (
    <CResult
      title="This is title content"
      subtitle="This is subtitle content"
      icon={<CIconFaceSmileFill />}
      extra={
        <CSpace>
          <CButton status="secondary">Again</CButton>
          <CButton status="primary">Back</CButton>
        </CSpace>
      }
    />
  );
}
