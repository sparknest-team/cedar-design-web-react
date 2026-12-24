import { useState } from "react";
import type { ListSize } from "@cedar-design/ui-react/list";

export default function ListSizeDemo() {
  const [size, setSize] = useState<ListSize>("md");

  return (
    <CSpace direction="column" size="lg">
      <CRadioGroup
        value={size}
        variant="enclosed"
        aria-label="列表尺寸"
        onValueChange={next => {
          if (next === "sm" || next === "md" || next === "lg") setSize(next);
        }}
      >
        <CRadio value="sm">sm</CRadio>
        <CRadio value="md">md</CRadio>
        <CRadio value="lg">lg</CRadio>
      </CRadioGroup>
      <CList size={size} header="列表标题">
        <CListItem>北京字节跳动科技有限公司</CListItem>
        <CListItem>字节跳动科技有限公司</CListItem>
        <CListItem>北京头条科技有限公司</CListItem>
        <CListItem>北京火山引擎科技有限公司</CListItem>
        <CListItem>中国北京字节跳动科技有限公司</CListItem>
      </CList>
    </CSpace>
  );
}
