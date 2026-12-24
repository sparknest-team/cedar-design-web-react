export default function AlertDismiss() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="closable"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>可关闭</h4>
        <CRow gutter={[40, 20]}>
          <CCol span={12}>
            <CAlert closable>这是一条信息提示。</CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="success" closable>
              这是一条成功提示。
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="warning" closable title="警告提示">
              这是一条警告提示。
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="danger" closable title="错误提示">
              这是一条错误提示。
            </CAlert>
          </CCol>
        </CRow>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="close-icon"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义关闭图标</h4>
        <CRow gutter={[40, 20]}>
          <CCol span={12}>
            <CAlert closable closeIcon={<CIconCloseCircle aria-hidden="true" />}>
              这是一条信息提示。
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert closable closeIcon="关闭">
              这是一条信息提示。
            </CAlert>
          </CCol>
        </CRow>
      </section>
    </div>
  );
}
