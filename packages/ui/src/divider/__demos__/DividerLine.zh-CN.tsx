const presets = ["xs", "sm", "md", "lg", "xl"] as const;
export default function DividerLine() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size-inset"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>间距与缩进</h4>
        <div>
          {presets.map((size) => (
            <div key={size}>
              <code>
                inset="{size}" spacing="{size}"
              </code>
              <CDivider inset={size} spacing={size} />
            </div>
          ))}
          <p>数值</p>
          <CDivider inset={24} spacing={16} />
          <p>CSS 长度</p>
          <CDivider inset="2rem" />
          <p>非对称</p>
          <CDivider inset={[8, 32]} spacing={[12, 24]} />
          <p>竖直</p>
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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>线型</h4>
        <div>
          <p>实线</p>
          <CDivider />
          <p>虚线</p>
          <CDivider type="dashed" />
          <p>点线</p>
          <CDivider type="dotted" />
          <p>双线</p>
          <CDivider type="double" thickness={3} />
        </div>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="opacity-color"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>颜色、线宽与透明度</h4>
        <div>
          <p>主题色</p>
          <CDivider color="var(--c-sys-color-action-primary)" />
          <p>线宽</p>
          <CDivider thickness={3} />
          <p>半透明</p>
          <CDivider thickness={3} opacity={0.5} />
          <p>隐藏线条，保留间距</p>
          <CDivider opacity={0} />
          <p>细线优先</p>
          <CDivider hairline thickness={4} />
        </div>
      </section>
    </div>
  );
}
