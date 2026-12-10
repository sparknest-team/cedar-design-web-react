import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

export default function GridLayout() {
  const [value, setValue] = useState<RadioValue | null>("1");
  return <CRadio.Group value={value} onValueChange={setValue}>
    <CGrid cols={3} colGap={24} rowGap={16}>
      {["1", "2", "3", "4", "5"].map(option => <CGrid.Item key={option}>
        <CRadio value={option} disabled={option === "2"}>Option {option}</CRadio>
      </CGrid.Item>)}
    </CGrid>
  </CRadio.Group>;
}
