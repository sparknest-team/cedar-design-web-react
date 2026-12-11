const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ColorSizes() {
  return (
    <CSpace wrap align="flex-start" size={12}>
      {sizes.map(size => <div key={size}>
        <p style={{ margin: "0 0 4px" }}>{size}</p>
        <CColor aria-label={"Swatch size " + size}
          size={size} defaultValue="#3C7EFF" showText editMode="direct" />
      </div>)}
    </CSpace>
  );
}
