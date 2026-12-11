export default function InputTagFallbackLabels() {
  return (
    <CInputTag
      aria-label="有名称的保存编号"
      defaultValue={[17, 28, 99]}
      options={[{ value: 17, label: "北站" }]}
      fallbackOption={(value) => (value === 28 ? { label: "南站" } : undefined)}
      clearable
    />
  );
}
