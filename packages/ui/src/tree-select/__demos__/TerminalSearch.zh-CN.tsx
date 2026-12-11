import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

async function loadTerminals(query: string) {
  return /^(上海|shanghai)$/i.test(query.trim()) ? [{ value: "waigaoqiao", label: "外高桥码头" }] : [];
}

export default function TerminalSearch() {
  const [value, setValue] = useState<TreeSelection>();
  const [queries, setQueries] = useState<string[]>([]);

  return (
    <CSpace direction="column" size={12}>
      <h4 style={{ margin: 0 }}>按城市查找码头</h4>
      <p style={{ margin: 0 }}>用拼音输入法输入“上海”，从结果中选择码头。</p>
      <CTreeSelect
        aria-label="城市码头"
        filterable
        retainInputValue={false}
        data={loadTerminals}
        onSearch={(query) => setQueries((current) => [...current, query])}
        onValueChange={setValue}
      />
      <p style={{ margin: 0 }}>
        已发送的查询 <output>{queries.join(", ") || "无"}</output>
      </p>
      <p style={{ margin: 0 }}>
        已选码头 <output>{value === "waigaoqiao" ? "外高桥码头" : "无"}</output>
      </p>
    </CSpace>
  );
}
