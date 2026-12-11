export default function InputTagMaxVisible() {
  return (
    <CInputTag
      aria-label="显示两个地区"
      defaultValue={["华东", "华西", "华南", "华北"]}
      maxTagCount={2}
      tagNowrap
      clearable
    />
  );
}
