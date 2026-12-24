const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function MentionWithPrefixes() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CMention options={options} placeholder="输入 @" aria-label="输入 @" />
      <CMention options={options} prefix="#" placeholder="输入 #" aria-label="输入 #" />
      <CMention options={options} prefix="$" placeholder="输入 $" aria-label="输入 $" />
    </CSpace>
  );
}
