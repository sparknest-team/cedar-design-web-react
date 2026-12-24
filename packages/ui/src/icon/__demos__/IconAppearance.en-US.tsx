export default function IconAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="size">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>size</h4>
        <CSpace wrap align="center" size={24}>
          <CIcon size={20}><CIconCheckCircle /></CIcon>
          <CIcon size={28}><CIconCheckCircle /></CIcon>
          <CIcon size={36}><CIconCheckCircle /></CIcon>
        </CSpace>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="color">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>color</h4>
        <CSpace wrap align="center" size={24}>
          <CIcon size={28} color="var(--c-primary-6)"><CIconCheckCircle /></CIcon>
          <CIcon size={28} color="var(--c-success-6)"><CIconCheckCircle /></CIcon>
        </CSpace>
      </section>
    </div>
  );
}
