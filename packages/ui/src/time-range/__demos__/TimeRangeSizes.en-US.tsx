const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function TimeRangeSizes() {
  return (
    <CSpace direction="column">
      {sizes.map((size) => (
        <CTimeRange key={size} size={size} style={{ width: 252 }} />
      ))}
    </CSpace>
  );
}
