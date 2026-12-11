const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function LinkAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>五种尺寸</h4>
        <CSpace direction="column" size="md">
          {sizes.map((size) => (
            <CSpace key={size} wrap size="md" align="center">
              <CLink size={size} status="primary">
                {size} 链接
              </CLink>
              <CLink size={size} status="primary" icon>
                {size} 图标
              </CLink>
              <CLink size={size} loading>
                {size} 加载中
              </CLink>
            </CSpace>
          ))}
        </CSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="link-status"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>链接状态</h4>
        <CSpace wrap size="sm">
          <CLink status="default">默认链接</CLink>
          <CLink status="primary">主要链接</CLink>
          <CLink status="secondary">次要链接</CLink>
          <CLink status="tertiary">三级链接</CLink>
          <CLink status="info">信息链接</CLink>
          <CLink status="success">成功链接</CLink>
          <CLink status="warning">警告链接</CLink>
          <CLink status="danger">危险链接</CLink>
        </CSpace>
      </section>
    </div>
  );
}
