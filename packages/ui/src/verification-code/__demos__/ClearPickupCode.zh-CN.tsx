import { useState } from "react";

export default function ClearPickupCode() {
  const [code, setCode] = useState<string | null>("5678");
  const [clearToNull, setClearToNull] = useState(false);
  const [finished, setFinished] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={clearToNull} onValueChange={(next) => setClearToNull(next === true)}>
        清空时保存 null
      </CCheckbox>
      <CVerificationCode
        ariaLabel="取件码"
        length={4}
        value={code}
        defaultValue="1234"
        editMode="click"
        clearable
        emptyValue={clearToNull ? null : undefined}
        onValueChange={setCode}
        onFinish={() => setFinished((count) => count + 1)}
      />
      <p role="status" style={{ margin: 0 }}>
        已保存：{JSON.stringify(code)} · 完成次数：{finished}
      </p>
    </CSpace>
  );
}
