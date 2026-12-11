export default function InputTagMaxVisible() {
  return (
    <CInputTag
      aria-label="Show two regions"
      defaultValue={["East", "West", "South", "North"]}
      maxTagCount={2}
      tagNowrap
      clearable
    />
  );
}
