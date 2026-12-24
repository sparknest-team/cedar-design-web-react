import { useRef, useState } from "react";
import type { TabsName } from "@cedar-design/ui-react/tabs";

const initialData = [
  { key: "1", title: "标签 1", content: "标签面板 1 内容" },
  { key: "2", title: "标签 2", content: "标签面板 2 内容" },
  { key: "3", title: "标签 3", content: "标签面板 3 内容" },
  { key: "4", title: "标签 4", content: "标签面板 4 内容" },
];

export default function Editable() {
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
    <CTabs
      variant="card"
      editable
      onAdd={handleAdd}
      onDelete={handleDelete}
      showAddButton
      autoSwitch
    >
      <CTabsNavs suffix={<CButton>操作</CButton>}>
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
  );
}
