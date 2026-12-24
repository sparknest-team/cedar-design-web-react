import { useRef, useState } from "react";
import type { TabsName } from "@cedar-design/ui-react/tabs";

const initialData = [
  { key: "1", title: "Tab 1", content: "Content of Tab Panel 1" },
  { key: "2", title: "Tab 2", content: "Content of Tab Panel 2" },
  { key: "3", title: "Tab 3", content: "Content of Tab Panel 3" },
  { key: "4", title: "Tab 4", content: "Content of Tab Panel 4" },
];

export default function Editable() {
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
    <CTabs
      variant="card"
      editable
      onAdd={handleAdd}
      onDelete={handleDelete}
      showAddButton
      autoSwitch
    >
      <CTabsNavs suffix={<CButton>Action</CButton>}>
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
