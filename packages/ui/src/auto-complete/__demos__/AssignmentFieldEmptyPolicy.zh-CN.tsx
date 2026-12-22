import { useState } from "react";

const unassigned = "未分配";
const emptyTextValues = ["", unassigned];
const emptyCodes = ["", "000000"];

export default function AssignmentFieldEmptyPolicy() {
  const [destination, setDestination] = useState<string | null>(unassigned);
  const [note, setNote] = useState<string | null>(unassigned);
  const [code, setCode] = useState<string | null>("000000");
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="配送字段空值规则">
      <CForm model={{ destination, note, code }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <CForm.Item field="destination" label="配送地点" required validateTrigger={[]}>
          <CAutoComplete aria-label="配送地点" value={destination} onValueChange={setDestination}
            editMode="direct" options={["北区仓库"]} emptyValues={emptyTextValues} />
        </CForm.Item>
        <CForm.Item field="note" label="配送备注" required validateTrigger={[]}>
          <CMention aria-label="配送备注" value={note} onValueChange={setNote}
            editMode="direct" options={["配送员"]} emptyValues={emptyTextValues} />
        </CForm.Item>
        <CForm.Item field="code" label="取件码" required validateTrigger={[]}>
          <CVerificationCode aria-label="取件码" value={code} onValueChange={setCode}
            editMode="direct" emptyValues={emptyCodes} />
        </CForm.Item>
        <CButton size="sm" htmlType="submit">保存配送信息</CButton>
      </CForm>
      <p>保存状态 <output>{saved ? "已保存" : "待填写"}</output></p>
    </section>
  );
}
