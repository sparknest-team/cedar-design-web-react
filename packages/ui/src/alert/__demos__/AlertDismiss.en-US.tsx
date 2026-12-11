export default function AlertDismiss() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="closable"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>closable</h4>
        <CRow gutter={[40, 20]}>
          <CCol span={12}>
            <CAlert closable>This is an info alert.</CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="success" closable>
              This is an success alert.
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="warning" closable title="Warning">
              This is an warning alert.
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="danger" closable title="Error">
              This is a danger alert.
            </CAlert>
          </CCol>
        </CRow>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="close-icon"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>close icon</h4>
        <CRow gutter={[40, 20]}>
          <CCol span={12}>
            <CAlert closable closeIcon={<CIconCloseCircle aria-hidden="true" />}>
              This is an info alert.
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert closable closeIcon="Close">
              This is an info alert.
            </CAlert>
          </CCol>
        </CRow>
      </section>
    </div>
  );
}
