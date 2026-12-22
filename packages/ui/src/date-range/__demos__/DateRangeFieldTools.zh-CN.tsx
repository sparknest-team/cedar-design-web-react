import { useState } from "react";

const initial = ["2025-01-15 09:00:00", "2025-01-20 18:00:00"];

function recentRange(months: number) {
  const end = new Date();
  const start = new Date(end);
  if (months === 0) {
    start.setDate(start.getDate() - 2);
  } else {
    start.setDate(1);
    start.setMonth(start.getMonth() - months);
    const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    start.setDate(Math.min(end.getDate(), lastDay));
  }
  return [start, end];
}

const shortcuts = [
  { label: "最近三天", value: () => recentRange(0) },
  { label: "最近一个月", value: () => recentRange(1) },
  { label: "最近半年", value: () => recentRange(6) },
  { label: "最近一年", value: () => recentRange(12) },
];

export default function DateRangeFieldTools() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [selected, setSelected] = useState<unknown>(initial);
  const [viewport, setViewport] = useState(["2025-01-01 00:00:00", "2025-02-01 00:00:00"]);
  const [notice, setNotice] = useState("");
  const [shortcutNotice, setShortcutNotice] = useState("");

  return (
    <div>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="起止选择模式"
        value={grouping}
        options={[
          { label: "依次选择起止", value: "part" },
          { label: "分别编辑起止", value: "endpoint" },
        ]}
        onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
      />
      <CDateRange
        aria-label="选择日期时间范围"
        rangeGrouping={grouping}
        showTime
        defaultValue={initial}
        onValueChange={(value) => setSelected(value)}
        inputEditable={false}
        format="DD/MM/YYYY HH:mm:ss"
        pickerValue={viewport}
        shortcuts={shortcuts}
        onPickerValueUpdate={(value) => {
          if (Array.isArray(value) && value.length === 2 && value.every((part): part is string => typeof part === "string")) {
            setViewport(value);
          }
        }}
        onPickerValueChange={(_value, _dates, texts) => {
          setNotice(String(texts));
        }}
        onSelectShortcut={(shortcut) => {
          setShortcutNotice(String(shortcut.label));
        }}
      />
      <p>
        选择模型：{JSON.stringify(selected)}；受控视口：{JSON.stringify(viewport)}
      </p>
      <p>
        视口通知：{notice}；快捷项通知：{shortcutNotice}
      </p>
      <p>翻月时保留已选日期。快捷项先选择草稿，确认后提交。</p>
    </div>
  );
}
