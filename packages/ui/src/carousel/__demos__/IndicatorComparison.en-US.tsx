import { useState } from "react";

const slides = [
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22240%22%3E%3Crect%20width%3D%22640%22%20height%3D%22240%22%20fill%3D%22%23286b72%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%22130%22%20text-anchor%3D%22middle%22%20fill%3D%22white%22%20font-size%3D%2236%22%3ESlide%201%3C%2Ftext%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22240%22%3E%3Crect%20width%3D%22640%22%20height%3D%22240%22%20fill%3D%22%234b5694%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%22130%22%20text-anchor%3D%22middle%22%20fill%3D%22white%22%20font-size%3D%2236%22%3ESlide%202%3C%2Ftext%3E%3C%2Fsvg%3E",
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22240%22%3E%3Crect%20width%3D%22640%22%20height%3D%22240%22%20fill%3D%22%23965734%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%22130%22%20text-anchor%3D%22middle%22%20fill%3D%22white%22%20font-size%3D%2236%22%3ESlide%203%3C%2Ftext%3E%3C%2Fsvg%3E",
];

const groups = [
  {
    name: "indicator-type",
    title: "Indicator types",
    values: [
      { label: "dot", type: "dot", position: "bottom" },
      { label: "line", type: "line", position: "bottom" },
      { label: "slider", type: "slider", position: "bottom" },
    ],
  },
  {
    name: "indicator-position",
    title: "Indicator positions",
    values: [
      { label: "top", type: "dot", position: "top" },
      { label: "outer", type: "dot", position: "outer" },
    ],
  },
] as const;

const bounds = { minWidth: 0, maxWidth: "100%" };
const caption = { margin: "0 0 8px" };

export default function IndicatorComparison() {
  const [current, setCurrent] = useState(1);
  return (
    <div className="indicator-comparison" style={{ ...bounds, display: "grid", gap: 24 }}>
      <p style={caption} role="status">Slide: {current}</p>
      {groups.map(group => (
        <section key={group.name} data-comparison-scene={group.name} style={bounds}>
          <h4 style={caption}>{group.title}</h4>
          <div
            className="indicator-comparison-grid"
            style={{ ...bounds, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 16 }}
          >
            {group.values.map(preset => (
              <div key={preset.label} style={bounds}>
                <p style={caption}><code>{preset.label}</code></p>
                <CCarousel
                  value={current}
                  onValueChange={setCurrent}
                  indicatorType={preset.type}
                  indicatorPosition={preset.position}
                  style={{ height: 150 }}
                >
                  {slides.map((src, index) => (
                    <CCarousel.Item key={src}>
                      <CImage
                        src={src}
                        alt={`Slide${index + 1}`}
                        width="100%"
                        height="100%"
                        objectFit="cover"
                        previewDisabled
                        style={{ pointerEvents: "none" }}
                      />
                    </CCarousel.Item>
                  ))}
                </CCarousel>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
