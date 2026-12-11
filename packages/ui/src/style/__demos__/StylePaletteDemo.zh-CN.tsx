import "@cedar-design/ui-react/style";

const scales = [
  ["primary", "主色"],
  ["success", "成功"],
  ["warning", "警告"],
  ["danger", "危险"],
  ["link", "链接"],
  ["gray", "灰色"],
  ["blue", "蓝色"],
  ["purple", "紫色"],
];

export default function StylePaletteDemo() {
  return (
    <section aria-label="色阶">
      {scales.map(([hue, name]) => (
        <div key={hue}>
          <h3>{name}</h3>
          <ol style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", padding: 0, listStyle: "none" }}>
            {Array.from({ length: 10 }, (_, index) => {
              const step = index + 1;
              const token = `--c-${hue}-${step}`;
              return (
                <li key={step} title={token} style={{ backgroundColor: `rgb(var(${token}))`, padding: 12 }}>
                  <span className="c-bg-1 c-text-1" style={{ padding: 2 }}>{step}</span>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
