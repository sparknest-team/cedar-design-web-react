import { useState } from "react";

export default function RequiredInput() {
  const [code, setCode] = useState<string | null>("A01");
  const [popup, setPopup] = useState(false);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="输入框必填与自定义空值">
      <label>
        <input type="checkbox" checked={popup} onChange={event => setPopup(event.target.checked)} />
        在弹层中编辑
      </label>
      <CForm model={{ code }} emptyValues={[""]} onSubmitSuccess={() => setSaved(code ?? "")}>
        <CForm.Item label="取件码" field="code" required validateTrigger={[]}>
          <CInput aria-label="取件码" value={code} onValueChange={setCode} editMode={popup ? "click" : "direct"}
            clearable emptyValue="unassigned" emptyValues={["", "unassigned"]} />
        </CForm.Item>
        <button type="submit">保存取件码</button>
      </CForm>
      <p>当前模型 <output>{code}</output></p>
      <p>已保存 <output>{saved}</output></p>
    </section>
  );
}
