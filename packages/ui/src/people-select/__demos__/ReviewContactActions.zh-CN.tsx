import { useState } from "react";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function ReviewContactActions() {
  const [offline, setOffline] = useState(false);
  const [status, setStatus] = useState("");
  async function notify(person: { value: string; label?: string }) {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 450));
    if (offline) throw new Error("通讯服务离线");
    setStatus("已接通: " + (person.label ?? person.value));
  }
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={offline} onValueChange={(next) => setOffline(next === true)}>
        模拟通讯服务离线
      </CCheckbox>
      <CPeopleSelect
        isLabel
        multiple
        value={["lin", "ada"]}
        options={directory}
        showPhone
        showChat
        call={notify}
        chat={notify}
        onActionError={(_, action) => setStatus(action === "call" ? "通话失败" : "消息发送失败")}
      />
      <CPeopleSelect
        isLabel
        value="bob"
        fallbackOption={(id) => directory.find((person) => person.value === id) ?? { value: id, label: id }}
        renderActions={({ person, disabled }) => (
          <CButton size="xs" disabled={disabled} onClick={() => setStatus("已记录: " + (person.label ?? person.value))}>
            记录联系人
          </CButton>
        )}
      />
      <output aria-live="polite">{status}</output>
    </CSpace>
  );
}
