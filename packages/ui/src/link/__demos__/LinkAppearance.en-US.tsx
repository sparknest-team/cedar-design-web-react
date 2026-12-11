const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function LinkAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>size</h4>
        <CSpace direction="column" size="md">
          {sizes.map((size) => (
            <CSpace key={size} wrap size="md" align="center">
              <CLink size={size} status="primary">
                {size} Link
              </CLink>
              <CLink size={size} status="primary" icon>
                {size} Icon
              </CLink>
              <CLink size={size} loading>
                {size} Loading
              </CLink>
            </CSpace>
          ))}
        </CSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="link-status"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>link status</h4>
        <CSpace wrap size="sm">
          <CLink status="default">Default link</CLink>
          <CLink status="primary">Primary link</CLink>
          <CLink status="secondary">Secondary link</CLink>
          <CLink status="tertiary">Tertiary link</CLink>
          <CLink status="info">Info link</CLink>
          <CLink status="success">Success link</CLink>
          <CLink status="warning">Warning link</CLink>
          <CLink status="danger">Danger link</CLink>
        </CSpace>
      </section>
    </div>
  );
}
