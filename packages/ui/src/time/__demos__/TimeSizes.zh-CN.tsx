const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function TimeSizes() {
  return (
    <CSpace direction="column">
      {sizes.map((size) => (
        <CTime key={size} aria-label={`${size} 尺寸时间`} size={size} style={{ width: 200 }} />
      ))}
    </CSpace>
  );
}
