export default function ResultHttp() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="403"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>HTTP状态码 403</h4>
        <CResult
          status="403"
          subtitle="Access to this resource on the server is denied."
          extra={
            <CSpace>
              <CButton status="primary">Back</CButton>
            </CSpace>
          }
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="404"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>HTTP状态码 404</h4>
        <CResult
          status="404"
          subtitle="Whoops, that page is gone."
          extra={
            <CSpace>
              <CButton status="primary">Back</CButton>
            </CSpace>
          }
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="500"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>HTTP状态码 500</h4>
        <CResult
          status="500"
          subtitle="This page isn’t working."
          extra={
            <CSpace>
              <CButton status="primary">Back</CButton>
            </CSpace>
          }
        />
      </section>
    </div>
  );
}
