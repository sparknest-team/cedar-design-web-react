import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

export default function InputTagSearchCreate() {
  const [value, setValue] = useState<TagSelection>([]);
  return (
    <CSpace direction="column" size={12}>
      <CInputTag
        aria-label="配送线路"
        placeholder="搜索线路或创建标签"
        value={value}
        onValueChange={setValue}
        minSearchLength={2}
        uniqueValue
        options={[
          {
            isGroup: true,
            label: "配送线路",
            options: [
              { value: "north", label: "北区线路", disabled: true },
              { value: "south", label: "南区线路" },
              { value: "west", label: "西区线路" },
            ],
          },
        ]}
      />
      <output aria-live="polite">{JSON.stringify(value)}</output>
    </CSpace>
  );
}
