const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return (
    <CSpace direction="column" size={16}>
      {sizes.map((size) => (
        <CSpace key={size} align="center" wrap size={12}>
          <span>{size}</span>
          <CInput
            size={size}
            aria-label={`Input ${size}`}
            placeholder="Input"
            style={{ width: 140 }}
          />
          <CButton size={size}>Button</CButton>
          <CButton size={size} icon={<CIconSearch />}>
            Search
          </CButton>
        </CSpace>
      ))}
    </CSpace>
  );
}
