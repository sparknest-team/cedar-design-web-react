import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(true);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CCheckbox checked={bordered} onValueChange={next => setBordered(next === true)}>Show borders</CCheckbox>
      <CDescriptions title="Receipt summary" layout="vertical" column={3} bordered={bordered}
        data={[
          { label: "Receipt status", value: "Delivered", span: 2 },
          { label: "Parcels", value: "2" },
          { label: "Note", value: "Packaging intact" },
        ]} />
    </CSpace>
  );
}
