const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function MentionWithPrefixes() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CMention options={options} placeholder="Input @" aria-label="Input @" />
      <CMention options={options} prefix="#" placeholder="Input #" aria-label="Input #" />
      <CMention options={options} prefix="$" placeholder="Input $" aria-label="Input $" />
    </CSpace>
  );
}
