export default function AlertContent() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="title"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>title</h4>
        <CRow gutter={[40, 20]}>
          <CCol span={12}>
            <CAlert title="Info">This is an info alert.</CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert title="Success" status="success">
              This is an success alert.
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="warning" title="Warning">
              This is an warning alert.
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="danger" title="Error">
              This is a danger alert.
            </CAlert>
          </CCol>
        </CRow>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="center"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>center</h4>
        <CAlert center>This is a centered alert.</CAlert>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="banner"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>banner</h4>
        <CAlert banner>This is a banner alert.</CAlert>
      </section>
    </div>
  );
}
