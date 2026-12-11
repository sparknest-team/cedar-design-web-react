import { type CSSProperties } from "react";
import type { AutoCompleteEntry } from "@cedar-design/ui-react/auto-complete";
const options: AutoCompleteEntry[] = [
  {
    isGroup: true,
    label: "North China",
    options: [
      { value: "beijing", label: "Beijing" },
      { value: "tianjin", label: "Tianjin" },
    ],
  },
  {
    isGroup: true,
    label: "East China",
    options: [
      { value: "shanghai", label: "Shanghai" },
      { value: "hangzhou", label: "Hangzhou" },
    ],
  },
];

export default function GroupedSuggestionsFooter() {
  return (
    <CSpace direction="column" size="md">
      <CAutoComplete
        options={options}
        shouldOpen={() => true}
        placeholder="Grouped suggestions"
        style={{ width: "280px" }}
        aria-label="Grouped suggestions"
      />
      <CAutoComplete
        options={options}
        shouldOpen={() => true}
        placeholder="Grouped suggestions with custom indentation"
        style={{ width: "280px" }}
        triggerProps={{
          popupStyle: {
            "--c-auto-complete-option-padding-horizontal": "20px",
          } as CSSProperties,
        }}
        aria-label="Grouped suggestions with custom indentation"
      />
    </CSpace>
  );
}
