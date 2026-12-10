export default function AlertWithoutIcon() {
  return (
    <CRow gutter={[40, 20]}>
      <CCol span={12}>
        <CAlert showIcon={false}>This is an info alert.</CAlert>
      </CCol>
      <CCol span={12}>
        <CAlert status="success" showIcon={false}>
          This is an success alert.
        </CAlert>
      </CCol>
      <CCol span={12}>
        <CAlert status="warning" showIcon={false} title="Warning">
          This is an warning alert.
        </CAlert>
      </CCol>
      <CCol span={12}>
        <CAlert status="danger" showIcon={false} title="Error">
          This is a danger alert.
        </CAlert>
      </CCol>
    </CRow>
  );
}
