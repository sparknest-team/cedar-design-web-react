export default function SpacePresets() {
  return (
    <div>
      {(["xs", "sm", "md", "lg", "xl"] as const).map(size => (
        <CSpace key={size} size={size} aria-label={"间距 " + size}>
          <code>{size}</code><span>收货</span><span>核对</span>
        </CSpace>
      ))}
    </div>
  );
}
