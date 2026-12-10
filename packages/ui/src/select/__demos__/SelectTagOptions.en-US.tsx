import type { SelectOption } from "@cedar-design/ui-react/select";

const colorOptions = [
  { value: 'urgent', label: 'Urgent', tagProps: { color: 'red' } },
  { value: 'high', label: 'High', tagProps: { status: 'danger' } },
  { value: 'medium', label: 'Medium', tagProps: { status: 'warning' } },
  { value: 'low', label: 'Low', tagProps: { status: 'success' } },
  { value: 'custom', label: 'Custom color', tagProps: { color: '#165DFF' } },
  {
    value: 'outline',
    label: 'Outline',
    tagProps: { variant: 'outline', status: 'primary' },
  },
] satisfies SelectOption[];

const widthOptions = [
  {
    value: 'long',
    label: 'This long option label demonstrates Tag Truncate at maximum width',
    tagProps: {
      nowrap: true,
      style: { maxWidth: '160px' },
    },
  },
  { value: 'short', label: 'Short label' },
] satisfies SelectOption[];

export default function SelectTagOptions() {
  return (
    <CSpace direction="column" size="lg">
      <CSelect multiple aria-label="Tag colors" placeholder="Please select ..." style={{ width: 520 }}
        defaultValue={["urgent", "high", "medium", "low", "custom", "outline"]} options={colorOptions} />
      <CSelect multiple aria-label="Tag width" placeholder="Please select ..." style={{ width: 320 }}
        defaultValue={["long"]} options={widthOptions} />
    </CSpace>
  );
}
