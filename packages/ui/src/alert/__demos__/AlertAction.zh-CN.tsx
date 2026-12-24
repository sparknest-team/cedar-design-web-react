export default function AlertAction() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CAlert
        closable
        action={
          <CButton size="sm" status="primary">
            详情
          </CButton>
        }
      >
        这是一条信息提示。
      </CAlert>
      <CAlert
        title="示例标题"
        closable
        action={
          <CButton size="sm" status="primary">
            详情
          </CButton>
        }
      >
        这是一条信息提示。
      </CAlert>
    </CSpace>
  );
}
