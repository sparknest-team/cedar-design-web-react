import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

export default function DeliveryCities() {
  const [cities, setCities] = useState<TagSelection>(["上海"]);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={dialog} onValueChange={(next) => setDialog(next === true)}>
        在弹层中编辑
      </CCheckbox>
      <CInputTag
        aria-label="配送城市"
        placeholder="搜索或添加城市"
        hint={false}
        editMode={dialog ? "click" : "direct"}
        value={cities}
        onValueChange={setCities}
        inputValue={query}
        onInputValueChange={setQuery}
        clearable
        uniqueValue
        options={[{ isGroup: true, label: "华东", options: ["上海", "杭州", "苏州"] }]}
      />
      <CButton size="sm" variant="outline" onMouseDown={(event) => event.preventDefault()} onClick={() => setQuery("杭州")}>
        搜索杭州
      </CButton>
    </CSpace>
  );
}
