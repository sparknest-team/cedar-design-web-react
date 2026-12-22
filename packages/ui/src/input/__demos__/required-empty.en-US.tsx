import { useState } from "react";

export default function RequiredInput() {
  const [code, setCode] = useState<string | null>("A01");
  const [popup, setPopup] = useState(false);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Required input with a custom empty value">
      <CCheckbox checked={popup} onValueChange={checked => setPopup(checked === true)}>
        Edit in a popup
      </CCheckbox>
      <CForm model={{ code }} emptyValues={[""]} onSubmitSuccess={() => setSaved(code ?? "")}>
        <CForm.Item label="Pickup code" field="code" required validateTrigger={[]}>
          <CInput aria-label="Pickup code" value={code} onValueChange={setCode} editMode={popup ? "click" : "direct"}
            clearable emptyValue="unassigned" emptyValues={["", "unassigned"]} />
        </CForm.Item>
        <CButton size="sm" htmlType="submit">Save pickup code</CButton>
      </CForm>
      <p>Current model <output>{code}</output></p>
      <p>Saved <output>{saved}</output></p>
    </section>
  );
}
