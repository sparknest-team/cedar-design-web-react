import { useState } from "react";

export default function DeliveryDetails() {
  const [vertical, setVertical] = useState(false);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical layout</CCheckbox>
      <CDescriptions title="Delivery details" bordered column={{xs: 1, md: 3}} layout={vertical ? "vertical" : "horizontal"} data={[
        {label: "Recipient", value: "Alex"},
        {label: "Status", value: "Delivered", span: 2},
        {label: "Note", value: "Left at reception"},
      ]} />
    </CSpace>
  );
}
