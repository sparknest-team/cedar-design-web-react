import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function RequiredTime() {
  const [time, setTime] = useState<TimeModelValue>("09:30");
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Required time with a custom empty value">
      <CForm model={{ time }} emptyValues={[null]} onSubmitSuccess={() => setSaved(String(time ?? ""))}>
        <CForm.Item field="time" label="Pickup time" required validateTrigger={[]}>
          <CTime value={time} onValueChange={setTime} editMode="direct" inputEditable format="HH:mm"
            clearable emptyValues={[0]} emptyValue={0} />
        </CForm.Item>
        <button type="submit">Save time</button>
      </CForm>
      <p>Current model <output>{String(time ?? "")}</output></p>
      <p>Saved time <output>{saved}</output></p>
    </section>
  );
}
