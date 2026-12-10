export default function DividerVertical() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", minHeight: 40 }}>
        <span>Before</span>
        <CDivider orientation="vertical" />
        <span>Middle</span>
        <CDivider orientation="vertical" type="dashed" />
        <span>After</span>
      </div>
      <div style={{ display: "flex", height: 160 }}>
        <CDivider
          orientation="vertical"
          textAlign="start"
          description="Start"
        />
        <CDivider orientation="vertical" description="Center" />
        <CDivider orientation="vertical" textAlign="end" description="End" />
      </div>
    </div>
  );
}
