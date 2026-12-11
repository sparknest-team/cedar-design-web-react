import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(true);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CCheckbox checked={bordered} onValueChange={next => setBordered(next === true)}>显示边框</CCheckbox>
      <CDescriptions title="签收摘要" layout="vertical" column={3} bordered={bordered}
        data={[
          { label: "签收状态", value: "已签收", span: 2 },
          { label: "包裹数量", value: "2" },
          { label: "备注", value: "包装完好" },
        ]} />
    </CSpace>
  );
}
