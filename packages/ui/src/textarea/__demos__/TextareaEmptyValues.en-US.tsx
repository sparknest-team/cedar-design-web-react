import { useState } from "react";
const emptyValues = [undefined, null, "", "CLEARED"];
export default function TextareaEmptyValues() {
  const [direct, setDirect] = useState<string | null>("Direct draft"),
    [deferred, setDeferred] = useState<string | null>("Deferred draft"),
    [sentinel, setSentinel] = useState(false);
  const emptyValue = sentinel ? "CLEARED" : null;
  return (
    <CSpace direction="column">
      <CSpace>
        <CButton onClick={() => setSentinel((v) => !v)}>
          Toggle empty value
        </CButton>
        <CButton
          onClick={() => {
            setDirect("Direct draft");
            setDeferred("Deferred draft");
          }}
        >
          Reset values
        </CButton>
      </CSpace>
      <p role="status">empty-value: {JSON.stringify(emptyValue)}</p>
      <CTextarea
        value={direct}
        onValueChange={setDirect}
        editMode="direct"
        emptyValue={emptyValue}
        emptyValues={emptyValues}
        clearable
        aria-label="Direct text"
        placeholder="Direct edit"
      />
      <CTextarea
        value={deferred}
        onValueChange={setDeferred}
        editMode="click"
        emptyValue={emptyValue}
        emptyValues={emptyValues}
        clearable
        aria-label="Deferred text"
        placeholder="Deferred edit"
      />
      <p>
        Switch the empty value before clearing. Confirm the deferred edit to
        update the model.
      </p>
      <pre>{JSON.stringify({ direct, deferred })}</pre>
    </CSpace>
  );
}
