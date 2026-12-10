import { cedarEnUS } from "@cedar-design/ui-react/locale";

const areas = [
  { value: "east", label: "East China", children: [
    { value: "shanghai", label: "Shanghai" },
    { value: "hangzhou", label: "Hangzhou" },
  ] },
];

const depots = Array.from({ length: 250 }, (_, index) => ({
  value: index + 1, label: `Depot ${index + 1}`,
}));

export default function DeliveryArea() {
  return <CConfigProvider locale={cedarEnUS}>
    <CCascader options={areas} filterable searchOptionOnlyLabel
      renderOption={option => <strong>{option.label}</strong>} pathMode clearable aria-label="Delivery area" placeholder="Delivery area"/>
    <CCascader options={depots} aria-label="Delivery depot" placeholder="Delivery depot"
      virtualListProps={{ height: 144, estimatedSize: 36, buffer: 1 }}/>
  </CConfigProvider>;
}
