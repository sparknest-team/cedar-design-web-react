import type { SelectOption } from "@cedar-design/ui-react/select";

const colorOptions = [
  { value: 'urgent', label: '紧急', tagProps: { color: 'red' } },
  { value: 'high', label: '高', tagProps: { status: 'danger' } },
  { value: 'medium', label: '中', tagProps: { status: 'warning' } },
  { value: 'low', label: '低', tagProps: { status: 'success' } },
  { value: 'custom', label: '自定义色', tagProps: { color: '#165DFF' } },
  {
    value: 'outline',
    label: '描边',
    tagProps: { variant: 'outline', status: 'primary' },
  },
] satisfies SelectOption[];

const widthOptions = [
  {
    value: 'long',
    label: '这是一段很长的选项文案，用来演示 Tag 最大宽度截断',
    tagProps: {
      nowrap: true,
      style: { maxWidth: '160px' },
    },
  },
  { value: 'short', label: '短标签' },
] satisfies SelectOption[];

export default function SelectTagOptions() {
  return (
    <CSpace direction="column" size="lg">
      <CSelect multiple aria-label="标签颜色" placeholder="Please select ..." style={{ width: 520 }}
        defaultValue={["urgent", "high", "medium", "low", "custom", "outline"]} options={colorOptions} />
      <CSelect multiple aria-label="标签宽度" placeholder="Please select ..." style={{ width: 320 }}
        defaultValue={["long"]} options={widthOptions} />
    </CSpace>
  );
}
