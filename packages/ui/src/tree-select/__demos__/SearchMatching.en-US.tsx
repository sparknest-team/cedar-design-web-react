import { useState } from "react";

const modes = [
  { value: "label", label: "Default: match only label" },
  { value: "both", label: "Configured: value or label" },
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
      <CFormItem layout="vertical" size="sm" label="Match field">
        <CRadioGroup
          aria-label="Match field"
          options={modes}
          variant="enclosed"
          size="sm"
          value={mode}
          onValueChange={(next) => setMode(String(next))}
        />
      </CFormItem>
      <CSpace>
        <CSwitch
          aria-label="Match case"
          value={caseSensitive}
          onValueChange={(next) => setCaseSensitive(next === true)}
        />
        <span>Match case</span>
      </CSpace>
      <CTreeSelect
        aria-label="Search matching example"
        value={value}
        onValueChange={(next) => setValue(typeof next === "string" ? next : "")}
        data={options}
        caseSensitive={caseSensitive}
        searchFields={searchFields}
        filterable
        placeholder="Enter Apple, apple, or USER_A"
      />
      <p style={{ margin: 0 }}>
        Searches labels case-insensitively by default; with both fields enabled, USER_A and Apple match the same option.
      </p>
    </CSpace>
  );
}
