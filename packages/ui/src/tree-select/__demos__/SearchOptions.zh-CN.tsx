import { useState } from "react";

const members = [
  {
    value: "team",
    label: "配送团队",
    children: [
      { value: "A-142", label: "林安" },
      { value: "B-159", label: "林安宁" },
      { value: "C-174", label: "暂不可用", disabled: true },
    ],
  },
];

export default function SearchOptions() {
  const [clear, setClear] = useState("");
  const [keep, setKeep] = useState("");
  const [popup, setPopup] = useState(false);
  const editMode = popup ? "click" : "direct";

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={popup} onValueChange={(next) => setPopup(next === true)}>
        使用点击弹窗编辑
      </CCheckbox>
      <p style={{ margin: 0 }}>
        在前两个字段搜索「林安」，对比选择后的搜索词。打开弹窗编辑后，可用 Escape 关闭并重开，验证是否保留搜索词。第三个字段可输入 A-142 按编号查找。
      </p>
      <CTreeSelect editMode={editMode} data={members} multiple filterable aria-label="选中后清空搜索词" onInputValueChange={setClear} />
      <output aria-label="选中后清空搜索词">{clear || "—"}</output>
      <CTreeSelect
        editMode={editMode}
        data={members}
        multiple
        filterable
        retainInputValue
        aria-label="选中后保留搜索词"
        onInputValueChange={setKeep}
      />
      <output aria-label="选中后保留搜索词">{keep || "—"}</output>
      <CTreeSelect data={members} filterable caseSensitive searchFields={["label", "value"]} aria-label="区分大小写，按名称或编号搜索" />
    </CSpace>
  );
}
