import { useRef, useState } from "react";
import type { TabsName, TabsVariant } from "@cedar-design/ui-react/tabs";

type TabsSize = "xs" | "sm" | "md" | "lg" | "xl";

const initialData = [
  { key: "1", title: "Tab 1", content: "Content of Tab Panel 1" },
  { key: "2", title: "Tab 2", content: "Content of Tab Panel 2" },
  { key: "3", title: "Tab 3", content: "Content of Tab Panel 3" },
  { key: "4", title: "Tab 4", content: "Content of Tab Panel 4" },
];

export default function Variants() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [size, setSize] = useState<TabsSize>("md");
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [data, setData] = useState(initialData);
  const countRef = useRef(5);

  const handleAdd = () => {
    const number = countRef.current++;
    setData((prev) =>
      prev.concat({
        key: `${number}`,
        title: `New Tab ${number}`,
        content: `Content of New Tab Panel ${number}`,
      }),
    );
  };

  const handleDelete = (key: TabsName) => {
    setData((prev) => prev.filter((item) => item.key !== String(key)));
  };

  return (
    <>
      <CSpace direction="column" size="lg">
        <CRadioGroup
          value={orientation}
          aria-label="Orientation"
          onValueChange={(value) => setOrientation(value as "horizontal" | "vertical")}
        >
          <CRadio value="horizontal">Horizontal</CRadio>
          <CRadio value="vertical">Vertical</CRadio>
        </CRadioGroup>
        <CRadioGroup
          value={variant}
          aria-label="Variant"
          onValueChange={(value) => setVariant(value as TabsVariant)}
        >
          <CRadio value="line">Line</CRadio>
          <CRadio value="card">Card</CRadio>
          <CRadio value="outline">Outline</CRadio>
          <CRadio value="plain">Plain</CRadio>
          <CRadio value="capsule">Capsule</CRadio>
          <CRadio value="enclosed">Enclosed</CRadio>
        </CRadioGroup>
        <CRadioGroup
          value={size}
          aria-label="Size"
          onValueChange={(value) => setSize(value as TabsSize)}
        >
          <CRadio value="xs">Xs</CRadio>
          <CRadio value="sm">Sm</CRadio>
          <CRadio value="md">Md</CRadio>
          <CRadio value="lg">Lg</CRadio>
          <CRadio value="xl">Xl</CRadio>
        </CRadioGroup>
      </CSpace>
      <CTabs
        variant={variant}
        size={size}
        orientation={orientation}
        editable
        onAdd={handleAdd}
        onDelete={handleDelete}
        showAddButton
        autoSwitch
        style={orientation !== "vertical" ? { height: "240px" } : undefined}
      >
        <CTabsNavs prefix={<CButton size="xs">Action</CButton>} suffix="suffix">
          {data.map((item, index) => (
            <CTabNav key={item.key} name={item.key} title={item.title} closable={index !== 2} />
          ))}
        </CTabsNavs>
        <CTabsItems>
          {data.map((item) => (
            <CTabItem key={item.key} name={item.key}>
              {item.content}
            </CTabItem>
          ))}
        </CTabsItems>
      </CTabs>
    </>
  );
}
