const data = [
  { label: "姓名", value: "苏格拉底" },
  { label: "手机号", value: "123-1234-1234" },
  { label: "现居地", value: "北京" },
  { label: "籍贯", value: "北京" },
  { label: "地址", value: "北京市海淀区知春路盈都大厦" },
];

export default function DescriptionsDemo() {
  return (
    <CSpace direction="column" size="lg">
      <CDescriptions data={data} title="用户信息" />
      <CDescriptions column={{ xs: 1, md: 3, lg: 4 }} title="用户信息">
        {data.map(item => (
          <CDescriptionsItem key={item.label} label={item.label}>
            <CTag>{item.value}</CTag>
          </CDescriptionsItem>
        ))}
      </CDescriptions>
    </CSpace>
  );
}
