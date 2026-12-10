export default function SpacePresets() {
  return (
    <div>
      {(["xs", "sm", "md", "lg", "xl"] as const).map(size => (
        <CSpace key={size} size={size} aria-label={"Gap " + size}>
          <code>{size}</code><span>Receive</span><span>Inspect</span>
        </CSpace>
      ))}
    </div>
  );
}
