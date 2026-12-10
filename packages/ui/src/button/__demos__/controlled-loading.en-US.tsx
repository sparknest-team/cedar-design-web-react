import { useState } from "react";
const delay = () => new Promise<void>((resolve) => setTimeout(resolve, 800));
export default function ButtonControlledLoading() {
  const [saving, setSaving] = useState(false);
  const [failing, setFailing] = useState(false);
  const [message, setMessage] = useState("Click Save to start");

  async function save() {
    if (saving) return;
    setSaving(true);
    try {
      await delay();
      setMessage("Saved");
    } finally {
      setSaving(false);
    }
  }
  async function recover() {
    if (failing) return;
    setFailing(true);
    try {
      await delay();
      throw new Error("Simulated failure");
    } catch (error) {
      if (error instanceof Error) setMessage(error.message);
    } finally {
      setFailing(false);
    }
  }
  return (
    <CSpace direction="column" size={12}>
      <p>Async click handlers own their loading state.</p>
      <CSpace wrap size={12}>
        <CButton loading={saving} onClick={save}>
          Save
        </CButton>
        <CButton loading={failing} onClick={recover}>
          Failure recovery
        </CButton>
      </CSpace>
      <p aria-live="polite">{message}</p>
    </CSpace>
  );
}
