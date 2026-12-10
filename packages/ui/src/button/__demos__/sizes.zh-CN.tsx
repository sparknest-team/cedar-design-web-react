const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return (
    <CSpace direction="column" size={16}>
      {sizes.map((size) => (
        <CSpace key={size} align="center" wrap size={12}>
          <span>{size}</span>
          <CInput
            size={size}
            aria-label={`输入框 ${size}`}
            placeholder="输入框"
            style={{ width: 140 }}
          />
          <CButton size={size}>按钮</CButton>
          <CButton size={size} icon={<CIconSearch />}>
            搜索
          </CButton>
        </CSpace>
      ))}
    </CSpace>
  );
}
