import { useRef, useState } from "react";
import type { TabsName, TabsVariant } from "@cedar-design/ui-react/tabs";

type TabsSize = "xs" | "sm" | "md" | "lg" | "xl";

const initialData = [
  { key: "1", title: "标签 1", content: "标签面板 1 内容" },
  { key: "2", title: "标签 2", content: "标签面板 2 内容" },
  { key: "3", title: "标签 3", content: "标签面板 3 内容" },
  { key: "4", title: "标签 4", content: "标签面板 4 内容" },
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
        title: `新标签 ${number}`,
        content: `新标签面板 ${number} 内容`,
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
          aria-label="排列方向"
          onValueChange={(value) => setOrientation(value as "horizontal" | "vertical")}
        >
          <CRadio value="horizontal">横向</CRadio>
          <CRadio value="vertical">纵向</CRadio>
        </CRadioGroup>
        <CRadioGroup
          value={variant}
          aria-label="外观变体"
          onValueChange={(value) => setVariant(value as TabsVariant)}
        >
          <CRadio value="line">线条</CRadio>
          <CRadio value="card">卡片</CRadio>
          <CRadio value="outline">描边</CRadio>
          <CRadio value="plain">简洁</CRadio>
          <CRadio value="capsule">胶囊</CRadio>
          <CRadio value="enclosed">围合</CRadio>
        </CRadioGroup>
        <CRadioGroup
          value={size}
          aria-label="尺寸"
          onValueChange={(value) => setSize(value as TabsSize)}
        >
          <CRadio value="xs">超小</CRadio>
          <CRadio value="sm">小</CRadio>
          <CRadio value="md">中</CRadio>
          <CRadio value="lg">大</CRadio>
          <CRadio value="xl">超大</CRadio>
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
        <CTabsNavs prefix={<CButton size="xs">操作</CButton>} suffix="附加内容">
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
