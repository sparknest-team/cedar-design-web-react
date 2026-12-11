export default function ResultOutcomes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="success"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>success</h4>
        <CResult
          status="success"
          title="This is title content"
          subtitle={"This is subtitle content"}
          extra={
            <CSpace>
              <CButton status="primary">Back</CButton>
            </CSpace>
          }
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="warning"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>warning</h4>
        <CResult
          status="warning"
          title="This is title content"
          subtitle={"This is subtitle content"}
          extra={
            <CSpace>
              <CButton status="primary">Back</CButton>
            </CSpace>
          }
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="error"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>error</h4>
        <CResult
          status="danger"
          title="This is title content"
          subtitle={"This is subtitle content"}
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
