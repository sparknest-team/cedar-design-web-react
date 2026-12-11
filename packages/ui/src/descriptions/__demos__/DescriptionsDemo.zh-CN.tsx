import { useState } from "react";

export default function DeliveryDetails() {
  const [vertical, setVertical] = useState(false);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>纵向布局</CCheckbox>
      <CDescriptions title="配送信息" bordered column={{xs: 1, md: 3}} layout={vertical ? "vertical" : "horizontal"} data={[
        {label: "收件人", value: "李明"},
        {label: "状态", value: "已签收", span: 2},
        {label: "备注", value: "前台代收"},
      ]} />
    </CSpace>
  );
}
