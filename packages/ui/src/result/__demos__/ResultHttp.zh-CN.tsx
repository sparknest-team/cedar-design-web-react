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
          subtitle="抱歉，您没有当前服务器资源的访问权限。"
          extra={
            <CSpace>
              <CButton status="primary">返回</CButton>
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
          subtitle="抱歉，您访问的页面不存在。"
          extra={
            <CSpace>
              <CButton status="primary">返回</CButton>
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
          subtitle="抱歉，服务器暂时无法响应。"
          extra={
            <CSpace>
              <CButton status="primary">返回</CButton>
            </CSpace>
          }
        />
      </section>
    </div>
  );
}
