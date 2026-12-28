export default function LoadingAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="size" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>size</h4>
        <CSpace align="center" justify="space-between">
          <CLoading size="sm" />
          <CLoading type="cube" size="sm" />
          <CLoading type="wave" size="sm" />
          <CLoading type="rect" size="sm" />
          <CLoading type="disappear" size="sm" />
          <CLoading size={32} />
        </CSpace>
      </section>
      <section data-comparison-scene="color" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>color</h4>
        <CSpace align="center" justify="space-between">
          <CLoading color="var(--c-sys-color-status-info)" />
          <CLoading type="cube" color="var(--c-sys-color-status-success)" />
          <CLoading type="wave" color="var(--c-sys-color-status-warning)" />
          <CLoading type="rect" color="var(--c-sys-color-status-danger)" />
          <CLoading type="disappear" color="var(--c-sys-color-content-disabled)" />
        </CSpace>
      </section>
      <section data-comparison-scene="type" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>type</h4>
        <CSpace align="center" justify="space-between">
          <CLoading />
          <CLoading type="cube" />
          <CLoading type="wave" />
          <CLoading type="rect" />
          <CLoading type="disappear" />
        </CSpace>
      </section>
    </div>
  );
}
