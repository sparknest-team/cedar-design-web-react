import "@cedar-design/ui-react/style";

export default function StyleElevationDemo() {
  return (
    <ol aria-label="Surface elevation levels" style={{ display: "flex", flexWrap: "wrap", gap: 20, listStyle: "none", padding: 16 }}>
      {Array.from({ length: 25 }, (_, level) => (
        <li key={level} className={`c-bg-2 c-elevation--${level}`} style={{ borderRadius: 4, padding: 16 }}>
          Level {level}
        </li>
      ))}
    </ol>
  );
}
