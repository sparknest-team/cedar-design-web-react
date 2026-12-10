import { useState } from "react";

const map =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
  );

const sampleItems = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success" as const, percent: 100 },
];

const stateOptions = [
  { value: "editable", label: "可编辑" },
  { value: "readonly", label: "只读" },
  { value: "disabled", label: "禁用" },
  { value: "reading", label: "纯阅读" },
];

export default function States() {
  const [mode, setMode] = useState("editable");
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <span>附件状态</span>
        <CSelect
          aria-label="附件状态"
          value={mode}
          options={stateOptions}
          clearable={false}
          style={{ width: 140 }}
          onValueChange={(next) => {
            if (typeof next === "string") setMode(next);
          }}
        />
      </CSpace>
      <CUpload
        aria-label="报销附件"
        defaultValue={sampleItems}
        readOnly={mode === "readonly"}
        disabled={mode === "disabled"}
        readPretty={mode === "reading"}
        listType="picture"
        showDownloadButton
        autoUpload={false}
      />
    </CSpace>
  );
}
