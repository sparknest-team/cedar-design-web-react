import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const modes = [
  { value: "label", label: "Default: match only label" },
  { value: "both", label: "Configuration: value or label" },
];
export default function SelectSearchMatching() {
  const [mode, setMode] = useState("label");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [value, setValue] = useState<DemoSelectValue>("");
  return (
    <CSpace direction="column" align="stretch">
      <CFormItem layout="vertical" size="sm" label="Match field">
        <CRadioGroup
          value={mode}
          onValueChange={(next) => setMode(String(next))}
          aria-label="Match field"
          options={modes}
          variant="enclosed"
          size="sm"
        />
      </CFormItem>
      <CSpace>
        <CSwitch
          value={caseSensitive}
          onValueChange={(next) => setCaseSensitive(next === true)}
          aria-label="Match case"
        />
        <span>Match case</span>
      </CSpace>
      <CSelect
        value={value}
        onValueChange={setValue}
        options={options}
        caseSensitive={caseSensitive}
        searchFields={mode === "both" ? ["value", "label"] : ["label"]}
        searchDelay={0}
        filterable
        placeholder="Input Apple, apple or USER_A"
        aria-label="Input Apple, apple or USER_A"
      />
      <p>
        {" "}
        Default search label, Case insensitive. With two fields configured,,
        USER_A and Apple can find the same option.{" "}
      </p>
    </CSpace>
  );
}
