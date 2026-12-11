import { useMemo, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const model = { code: "OPS-01" };

export default function RetryFieldValidation() {
  const form = useRef<FormInstance>(null);
  const [offline, setOffline] = useState(true);
  const [status, setStatus] = useState("");

  const rules = useMemo(() => ({ validator: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (offline) throw new Error("Validation service unavailable");
  } }), [offline]);

  return <section aria-label="Retry field validation">
    <label>
      <input type="checkbox" checked={offline} onChange={event => setOffline(event.currentTarget.checked)} />
      Simulate service outage
    </label>
    <CForm ref={form} model={model}>
      <CForm.Item field="code" label="Project code" feedback validateTrigger={[]}
        rules={rules}>
        <CInput value={model.code} readOnly />
      </CForm.Item>
    </CForm>
    <button type="button" onClick={() => {
      form.current?.setFields({ code: { message: "Project code already in use" } });
      setStatus("");
    }}>Set server error</button>
    <button type="button" onClick={async () => {
      const instance = form.current;
      if (!instance) return;
      setStatus("Checking");
      try {
        const errors = await instance.validateField("code");
        setStatus(errors ? "Project code failed validation" : "Validation passed");
      } catch {
        setStatus("Validation service unavailable");
      }
    }}>Validate project code</button>
    <p role="status">{status}</p>
  </section>;
}
