import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

const options = ["1", "2", "3", "4", "5"];

export default function GridLayout() {
  const [value, setValue] = useState<CheckboxValue[] | null>(["1", "2"]);
  return <CCheckbox.Group value={value} onValueChange={setValue}>
    <CGrid cols={3} colGap={24} rowGap={16}>
      {options.map(option => <CGrid.Item key={option}>
        <CCheckbox value={option} disabled={option === "2"}>Option {option}</CCheckbox>
      </CGrid.Item>)}
    </CGrid>
  </CCheckbox.Group>;
}
