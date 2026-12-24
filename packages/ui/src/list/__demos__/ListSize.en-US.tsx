import { useState } from "react";
import type { ListSize } from "@cedar-design/ui-react/list";

export default function ListSizeDemo() {
  const [size, setSize] = useState<ListSize>("md");

  return (
    <CSpace direction="column" size="lg">
      <CRadioGroup
        value={size}
        variant="enclosed"
        aria-label="List size"
        onValueChange={next => {
          if (next === "sm" || next === "md" || next === "lg") setSize(next);
        }}
      >
        <CRadio value="sm">sm</CRadio>
        <CRadio value="md">md</CRadio>
        <CRadio value="lg">lg</CRadio>
      </CRadioGroup>
      <CList size={size} header="List title">
        <CListItem>Beijing Bytedance Technology Co., Ltd.</CListItem>
        <CListItem>Bytedance Technology Co., Ltd.</CListItem>
        <CListItem>Beijing Toutiao Technology Co., Ltd.</CListItem>
        <CListItem>Beijing Volcengine Technology Co., Ltd.</CListItem>
        <CListItem>China Beijing Bytedance Technology Co., Ltd.</CListItem>
      </CList>
    </CSpace>
  );
}
