const presets = ["xs", "sm", "md", "lg", "xl"] as const;
export default function DividerLine() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size-inset"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          Spacing &amp;amp; Inset
        </h4>
        <div>
          {presets.map((size) => (
            <div key={size}>
              <code>
                inset="{size}" spacing="{size}"
              </code>
              <CDivider inset={size} spacing={size} />
            </div>
          ))}
          <p>Number · inset=24, spacing=16</p>
          <CDivider inset={24} spacing={16} />
          <p>CSS length · inset=2rem</p>
          <CDivider inset="2rem" />
          <p>Asymmetric · inset=[8, 32], spacing=[12, 24]</p>
          <CDivider inset={[8, 32]} spacing={[12, 24]} />
          <p>Vertical · inset=[8, 24], spacing=[12, 20]</p>
          <div style={{ display: "flex", alignItems: "center", height: 96 }}>
            <span>Before</span>
            <CDivider
              orientation="vertical"
              inset={[8, 24]}
              spacing={[12, 20]}
            />
            <span>After</span>
          </div>
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="line-type"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Line Style</h4>
        <div>
          <p>solid</p>
          <CDivider />
          <p>dashed</p>
          <CDivider type="dashed" />
          <p>dotted</p>
          <CDivider type="dotted" />
          <p>double · 3px</p>
          <CDivider type="double" thickness={3} />
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="opacity-color"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          Color, Thickness &amp;amp; Opacity
        </h4>
        <div>
          <p>Theme color</p>
          <CDivider color="var(--c-sys-color-action-primary)" />
          <p>Thickness · 3px</p>
          <CDivider thickness={3} />
          <p>Half opacity · 0.5</p>
          <CDivider thickness={3} opacity={0.5} />
          <p>Zero opacity preserves spacing</p>
          <CDivider opacity={0} />
          <p>Hairline overrides thickness</p>
          <CDivider hairline thickness={4} />
        </div>
      </section>
    </div>
  );
}
