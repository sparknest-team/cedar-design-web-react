import { useRef } from "react";
import type { ListInstance } from "@cedar-design/ui-react/list";

const rows = Array.from({ length: 1000 }, (_, id) => ({ id, name: `记录 ${id + 1}` }));

export default function ListDemo() {
  const list = useRef<ListInstance>(null);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace wrap>
        <CButton onClick={() => list.current?.scrollIntoView({ key: 499, align: "top" })}>第 500 项置顶</CButton>
        <CButton onClick={() => list.current?.scrollIntoView({ key: 499, align: "bottom" })}>第 500 项置底</CButton>
        <CButton onClick={() => list.current?.scrollIntoView({ key: 499, align: "auto" })}>仅滚动到可见</CButton>
      </CSpace>
      <CList
        ref={list}
        data={rows}
        virtualListProps={{ height: 240, itemKey: "id", estimatedSize: 48, buffer: 10 }}
        renderItem={({ item, index }) => (
          <CListItem key={item.id} prefix={index + 1}>
            {item.name}
          </CListItem>
        )}
      />
    </CSpace>
  );
}
