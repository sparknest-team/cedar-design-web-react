import "@cedar-design/ui-react/style";

export default function StyleElevationDemo() {
  return (
    <ol aria-label="表面阴影级别" style={{ display: "flex", flexWrap: "wrap", gap: 20, listStyle: "none", padding: 16 }}>
      {Array.from({ length: 25 }, (_, level) => (
        <li key={level} className={`c-surface-raised c-content-primary c-elevation--${level}`} style={{ borderRadius: 4, padding: 16 }}>
          阴影级别 {level}
        </li>
      ))}
    </ol>
  );
}
