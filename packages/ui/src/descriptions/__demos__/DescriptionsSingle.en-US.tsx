import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
type SizeValue = (typeof sizes)[number];

const data = [
  { label: "Name", value: "Socrates" },
  { label: "Mobile", value: "123-1234-1234" },
  { label: "Residence", value: "Beijing" },
  { label: "Hometown", value: "Beijing" },
  { label: "Address", value: "Yingdu Building, Zhichun Road, Beijing" },
];

export default function DescriptionsSingle() {
  const [size, setSize] = useState<SizeValue>("md");

  return (
    <div>
      <CRadioGroup
        value={size}
        variant="enclosed"
        aria-label="Size"
        onValueChange={next => {
          const found = sizes.find(item => item === next);
          if (found) setSize(found);
        }}
      >
        {sizes.map(value => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <CDescriptions column={1} data={data} size={size} style={{ marginTop: 20 }} title="User Info" />
    </div>
  );
}
