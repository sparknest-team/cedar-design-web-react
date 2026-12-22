export default function InputTagMaxVisible() {
  return (
    <CInputTag
      aria-label="Show up to three tags"
      defaultValue={["One", "Two", "Three", "Four"]}
      placeholder="Please enter"
      maxTagCount={3}
      clearable
    />
  );
}
