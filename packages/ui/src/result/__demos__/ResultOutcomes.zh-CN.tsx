export default function ResultOutcomes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="success"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>成功状态</h4>
        <CResult
          status="success"
          title="操作已成功完成"
          subtitle="这里是结果页的补充说明内容"
          extra={
            <CSpace>
              <CButton status="primary">返回</CButton>
            </CSpace>
          }
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="warning"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>警告状态</h4>
        <CResult
          status="warning"
          title="操作存在需要注意的事项"
          subtitle="这里是结果页的补充说明内容"
          extra={
            <CSpace>
              <CButton status="primary">返回</CButton>
            </CSpace>
          }
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="error"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>错误状态</h4>
        <CResult
          status="danger"
          title="操作提交失败"
          subtitle="这里是结果页的补充说明内容"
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
