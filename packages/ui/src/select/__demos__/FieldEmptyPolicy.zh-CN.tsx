import { useState } from "react";

const options = [{ label: "北区站点", value: "north" }];
const emptyTextValues = ["", "unassigned"];

export default function FieldEmptyPolicy() {
  const [location, setLocation] = useState("unassigned");
  const [note, setNote] = useState<string | null | undefined>("unassigned");
  const [amount, setAmount] = useState<number | null | undefined>(0);
  const [query, setQuery] = useState<string | null | undefined>("unassigned");
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="表单字段空值覆盖">
      <CForm model={{ location, note, amount, query }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([location, note, amount, query].join(" / "))}>
        <CForm.Item field="location" label="取件点" required validateTrigger={[]}>
          <CSelect options={options} value={location} onValueChange={next => setLocation(typeof next === "string" ? next : "")} editMode="direct"
            emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </CForm.Item>
        <CForm.Item field="note" label="取件说明" required validateTrigger={[]}>
          <CTextarea value={note} onValueChange={setNote} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </CForm.Item>
        <CForm.Item field="amount" label="包裹数量" required validateTrigger={[]}>
          <CInputNumber value={amount} onValueChange={setAmount} min={0} emptyValues={[0]} emptyValue={0} clearable />
        </CForm.Item>
        <CForm.Item field="query" label="搜索词" required validateTrigger={[]}>
          <CSearch value={query} onValueChange={setQuery} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </CForm.Item>
        <button type="button" onClick={() => {
          setLocation("north"); setNote("抵达后联系"); setAmount(2); setQuery("北区");
        }}>填写默认信息</button>
        <button type="button" onClick={() => {
          setLocation("unassigned"); setNote("unassigned"); setAmount(0); setQuery("unassigned"); setSaved("");
        }}>写入空值</button>
        <button type="submit">保存取件信息</button>
      </CForm>
      <p>已保存取件信息 <output>{saved}</output></p>
    </section>
  );
}
