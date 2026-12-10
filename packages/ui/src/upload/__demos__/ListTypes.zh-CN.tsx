import { useState } from "react";

const map =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
  );

const sampleItems = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success" as const, percent: 100 },
];

const layoutOptions = [
  { value: "text", label: "文本" },
  { value: "picture", label: "图片列表" },
  { value: "picture-card", label: "图片卡片" },
];

export default function ListTypes() {
  const [type, setType] = useState<"text" | "picture" | "picture-card">("text");
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <span>列表样式</span>
        <CSelect
          aria-label="列表样式"
          value={type}
          options={layoutOptions}
          clearable={false}
          style={{ width: 140 }}
          onValueChange={(next) => {
            if (next === "text" || next === "picture" || next === "picture-card") setType(next);
          }}
        />
      </CSpace>
      <CUpload aria-label="报销附件" defaultValue={sampleItems} listType={type} multiple autoUpload={false} />
    </CSpace>
  );
}
