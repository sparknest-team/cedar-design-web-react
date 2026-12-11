export default function InputTagFallbackLabels() {
  return (
    <CInputTag
      aria-label="Saved IDs with labels"
      defaultValue={[17, 28, 99]}
      options={[{ value: 17, label: "North station" }]}
      fallbackOption={(value) => (value === 28 ? { label: "South station" } : undefined)}
      clearable
    />
  );
}
