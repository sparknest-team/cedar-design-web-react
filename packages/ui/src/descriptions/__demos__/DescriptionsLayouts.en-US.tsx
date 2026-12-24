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

const inlineAutoData = [
  { label: "Name:", value: "Socrates" },
  { label: "Mobile:", value: "123-1234-1234" },
  { label: "Residence:", value: "Beijing" },
];

export default function DescriptionsLayouts() {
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
      <div style={{ marginTop: 20 }}>
        <CDescriptions data={data} size={size} title="User Info (horizontal)" bordered />
        <CDescriptions data={data} size={size} title="User Info (inline-horizontal)" layout="inline-horizontal" bordered />
        <CDescriptions data={data} size={size} title="User Info (vertical)" layout="vertical" bordered />
        <CDescriptions data={data} size={size} title="User Info (inline-vertical)" layout="inline-vertical" bordered />
        <CDescriptions data={inlineAutoData} size={size} title="User Info (inline-auto)" layout="inline-auto" />
      </div>
    </div>
  );
}
