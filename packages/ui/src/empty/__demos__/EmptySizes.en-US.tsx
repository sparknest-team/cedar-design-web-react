export default function EmptySizes() {
  return (
    <CSpace direction="column">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <CEmpty
          key={size}
          imageSize={size}
          description={`image-size: ${size}`}
        />
      ))}
    </CSpace>
  );
}
