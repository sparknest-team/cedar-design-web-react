export default function ResultCustom() {
  return (
    <CResult
      title="这里是结果标题内容"
      subtitle="这里是结果副标题补充内容"
      icon={<CIconFaceSmileFill />}
      extra={
        <CSpace>
          <CButton status="secondary">重试</CButton>
          <CButton status="primary">返回</CButton>
        </CSpace>
      }
    />
  );
}
