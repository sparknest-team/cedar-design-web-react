import "@cedar-design/ui-react/style";

export default function StyleElevationDemo() {
  return (
    <CSpace size={[24, 24]} wrap style={{ marginTop: 8 }}>
      {Array.from({ length: 25 }, (_, level) => (
        <div
          key={level}
          className={`c-elevation--${level}`}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: 72,
            height: 72,
            borderRadius: 4,
            background: "var(--c-sys-color-surface-page)",
          }}
        >
          {level}
        </div>
      ))}
    </CSpace>
  );
}
