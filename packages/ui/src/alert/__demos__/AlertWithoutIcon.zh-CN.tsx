export default function AlertWithoutIcon() {
  return (
    <CRow gutter={[40, 20]}>
      <CCol span={12}>
        <CAlert showIcon={false}>这是一条信息提示。</CAlert>
      </CCol>
      <CCol span={12}>
        <CAlert status="success" showIcon={false}>
          这是一条成功提示。
        </CAlert>
      </CCol>
      <CCol span={12}>
        <CAlert status="warning" showIcon={false} title="警告提示">
          这是一条警告提示。
        </CAlert>
      </CCol>
      <CCol span={12}>
        <CAlert status="danger" showIcon={false} title="错误提示">
          这是一条错误提示。
        </CAlert>
      </CCol>
    </CRow>
  );
}
