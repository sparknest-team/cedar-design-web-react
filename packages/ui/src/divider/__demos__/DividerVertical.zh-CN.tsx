export default function DividerVertical() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", minHeight: 40 }}>
        <span>之前</span>
        <CDivider orientation="vertical" />
        <span>中间</span>
        <CDivider orientation="vertical" type="dashed" />
        <span>之后</span>
      </div>
      <div style={{ display: "flex", height: 160 }}>
        <CDivider orientation="vertical" textAlign="start" description="起点" />
        <CDivider orientation="vertical" description="居中" />
        <CDivider orientation="vertical" textAlign="end" description="终点" />
      </div>
    </div>
  );
}
