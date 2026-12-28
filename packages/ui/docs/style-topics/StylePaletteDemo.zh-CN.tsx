import "@cedar-design/ui-react/style";

const scales = [["primary","主色"],["success","成功"],["warning","警告"],["danger","危险"],["link","链接"],["gray","灰色"],["blue","蓝色"],["purple","紫色"]] as const;

export default function StylePaletteDemo() {
  return (
    <section aria-label="色阶">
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
