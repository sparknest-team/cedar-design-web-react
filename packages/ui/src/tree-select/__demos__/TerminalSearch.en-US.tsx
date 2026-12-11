import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

async function loadTerminals(query: string) {
  return /^shanghai$/i.test(query.trim()) ? [{ value: "waigaoqiao", label: "Waigaoqiao terminal" }] : [];
}

export default function TerminalSearch() {
  const [value, setValue] = useState<TreeSelection>();
  const [queries, setQueries] = useState<string[]>([]);

  return (
    <CSpace direction="column" size={12}>
      <h4 style={{ margin: 0 }}>Find a terminal by city</h4>
      <p style={{ margin: 0 }}>Use an input method to enter Shanghai, then choose the terminal from the results.</p>
      <CTreeSelect
        aria-label="City terminal"
        filterable
        retainInputValue={false}
        data={loadTerminals}
        onSearch={(query) => setQueries((current) => [...current, query])}
        onValueChange={setValue}
      />
      <p style={{ margin: 0 }}>
        Sent queries <output>{queries.join(", ") || "None"}</output>
      </p>
      <p style={{ margin: 0 }}>
        Selected terminal <output>{value === "waigaoqiao" ? "Waigaoqiao terminal" : "None"}</output>
      </p>
    </CSpace>
  );
}
