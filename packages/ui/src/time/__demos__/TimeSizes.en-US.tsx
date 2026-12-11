const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function TimeSizes() {
  return (
    <CSpace direction="column">
      {sizes.map((size) => (
        <CTime key={size} aria-label={`${size} time field`} size={size} style={{ width: 200 }} />
      ))}
    </CSpace>
  );
}
