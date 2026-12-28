export default function ErrorState() {
  return (
    <CSpace size={16} wrap>
      <CImage width="160" height="120" src="data:image/png;base64,AA==" />
      <CImage
        width="160"
        height="120"
        src="data:image/png;base64,AA=="
        alt="Custom error content"
        error={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
              color: "var(--c-sys-color-content-tertiary)",
              fontSize: 12,
            }}
          >
            Load failed
          </div>
        }
      />
    </CSpace>
  );
}
