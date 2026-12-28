import "@cedar-design/ui-react/style";

const scales = [["primary","Primary"],["success","Success"],["warning","Warning"],["danger","Danger"],["link","Link"],["gray","Gray"],["blue","Blue"],["purple","Purple"]] as const;

export default function StylePaletteDemo() {
  return (
    <section aria-label="Color scales">
      {scales.map(([hue, name]) => (
        <div key={hue}>
          <h3 className="c-content-primary">{name}</h3>
          <ol style={{ display: "grid", gridTemplateColumns: "repeat(10, minmax(0, 1fr))", gap: 2, padding: 0, listStyle: "none" }}>
            {Array.from({ length: 10 }, (_, index) => {
              const step = index + 1;
              const token = `--c-${hue}-${step}`;
              return (
                <li
                  key={step}
                  title={token}
                  style={{
                    backgroundColor: `var(${token})`,
                    color: step > 5 ? "#fff" : "#000",
                    padding: "10px 4px",
                    textAlign: "center",
                    fontSize: 12,
                  }}
                >
                  {step}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
