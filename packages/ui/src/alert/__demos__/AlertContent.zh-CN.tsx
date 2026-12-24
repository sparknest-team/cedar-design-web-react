export default function AlertContent() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="title"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>提示标题</h4>
        <CRow gutter={[40, 20]}>
          <CCol span={12}>
            <CAlert title="信息提示">这是一条信息提示。</CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert title="成功提示" status="success">
              这是一条成功提示。
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="warning" title="警告提示">
              这是一条警告提示。
            </CAlert>
          </CCol>
          <CCol span={12}>
            <CAlert status="danger" title="错误提示">
              这是一条错误提示。
            </CAlert>
          </CCol>
        </CRow>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="center"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>居中</h4>
        <CAlert center>这是一条居中显示的提示。</CAlert>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="banner"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>顶部公告</h4>
        <CAlert banner>这是一条顶部通栏公告提示。</CAlert>
      </section>
    </div>
  );
}
