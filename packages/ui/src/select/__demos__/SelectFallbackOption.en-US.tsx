import type { SelectProps } from "@cedar-design/ui-react/select";

const cities = ["Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true }];
const moreCities = [...cities, "Shenzhen", "Chengdu", "Wuhan"];
const fallback: Exclude<SelectProps["fallbackOption"], boolean | undefined> = value => ({
  value, label: `++${String(value)}++`,
});

export default function SelectFallbackOption() {
  return (
    <CSpace direction="column" size="lg">
      <CSelect aria-label="Fallback city" style={{ width: 320 }} placeholder="Please select ..."
        defaultValue="Shanxi" fallbackOption={fallback} options={cities} />
      <CSelect aria-label="Saved city" style={{ width: 320 }} placeholder="Please select ..."
        defaultValue="Shanxi" fallbackOption={fallback} options={cities} />
      <CSelect aria-label="Fallback cities" style={{ width: 320 }} placeholder="Please select ..."
        multiple defaultValue={["Shanxi", "Nanjing", "Hangzhou"]} fallbackOption={fallback} options={moreCities} />
    </CSpace>
  );
}
