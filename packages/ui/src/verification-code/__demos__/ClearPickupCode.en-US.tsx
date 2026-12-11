import { useState } from "react";

export default function ClearPickupCode() {
  const [code, setCode] = useState<string | null>("5678");
  const [clearToNull, setClearToNull] = useState(false);
  const [finished, setFinished] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={clearToNull} onValueChange={(next) => setClearToNull(next === true)}>
        Store null when cleared
      </CCheckbox>
      <CVerificationCode
        ariaLabel="Pickup code"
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
        Saved: {JSON.stringify(code)} · Completions: {finished}
      </p>
    </CSpace>
  );
}
