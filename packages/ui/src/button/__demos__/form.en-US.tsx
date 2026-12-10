import { useState } from "react";

export default function ButtonForm() {
  const [value, setValue] = useState("Editable");
  const [submissions, setSubmissions] = useState(0);
  const [event, setEvent] = useState("Use Tab or Enter");

  return (
    <>
      <CForm
        onSubmit={() => setSubmissions((n) => n + 1)}
        onReset={() => setValue("Editable")}
        style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
      >
        <CInput
          value={value}
          onValueChange={(next) => setValue(next ?? "")}
          aria-label="Example field"
          placeholder="Example field"
          style={{ width: "100%", maxWidth: 280 }}
        />
        <CButton htmlType="submit">Submit</CButton>
        <CButton htmlType="reset">Reset</CButton>
        <CButton focusable={false}>Skip Tab</CButton>
        <CButton
          onFocus={() => setEvent("focus")}
          onBlur={() => setEvent("blur")}
          onClick={() => setEvent("click")}
        >
          Event target
        </CButton>
      </CForm>
      <p aria-live="polite">
        Submissions: {submissions}; {event}
      </p>
    </>
  );
}
