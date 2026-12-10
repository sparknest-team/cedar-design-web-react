import { cedarZhCN } from "@cedar-design/ui-react/locale";

const areas = [
  { value: "east", label: "华东", children: [
    { value: "shanghai", label: "上海" },
    { value: "hangzhou", label: "杭州" },
  ] },
];

const depots = Array.from({ length: 250 }, (_, index) => ({
  value: index + 1, label: `站点 ${index + 1}`,
}));

export default function DeliveryArea() {
  return <CConfigProvider locale={cedarZhCN}>
    <CCascader options={areas} filterable searchOptionOnlyLabel
      renderOption={option => <strong>{option.label}</strong>} pathMode clearable aria-label="配送区域" placeholder="配送区域"/>
    <CCascader options={depots} aria-label="配送站" placeholder="配送站"
      virtualListProps={{ height: 144, estimatedSize: 36, buffer: 1 }}/>
  </CConfigProvider>;
}
