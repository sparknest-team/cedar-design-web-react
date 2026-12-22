import { useState } from "react";

const modes = [
  { value: "label", label: "默认：只匹配 label" },
  { value: "both", label: "配置：value 或 label" },
];

const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];

export default function SearchMatching() {
  const [value, setValue] = useState("");
  const [mode, setMode] = useState("label");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const searchFields: ("label" | "value")[] = mode === "both" ? ["value", "label"] : ["label"];

  return (
    <CSpace direction="column" size={12}>
      <CFormItem layout="vertical" size="sm" label="匹配字段">
        <CRadioGroup
          aria-label="匹配字段"
          options={modes}
          variant="enclosed"
          size="sm"
          value={mode}
          onValueChange={(next) => setMode(String(next))}
        />
      </CFormItem>
      <CSpace>
        <CSwitch
          aria-label="区分大小写"
          value={caseSensitive}
          onValueChange={(next) => setCaseSensitive(next === true)}
        />
        <span>区分大小写</span>
      </CSpace>
      <CTreeSelect
        aria-label="搜索匹配示例"
        value={value}
        onValueChange={(next) => setValue(typeof next === "string" ? next : "")}
        data={options}
        caseSensitive={caseSensitive}
        searchFields={searchFields}
        filterable
        placeholder="输入 Apple、apple 或 USER_A"
      />
      <p style={{ margin: 0 }}>
        默认搜索 label，不区分大小写；配置两字段后，USER_A 和 Apple 都能找到同一个选项。
      </p>
    </CSpace>
  );
}
