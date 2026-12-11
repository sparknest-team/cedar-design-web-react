import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeForm() {
  const [window, setWindow] = useState<TimeRangeModelValue>([]);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Automatically labelled time range">
      <CForm model={{ window }} onSubmitSuccess={() => setSaved(window?.join(" – ") ?? "")}>
        <CForm.Item field="window" label="Pickup window" required validateTrigger={[]}>
          <CTimeRange value={window} onValueChange={setWindow} emptyValues={[null]} editMode="direct" inputEditable format="HH:mm"
            placeholder={["Start time", "End time"]}
            suffix={<button type="button" onClick={() => setWindow(["09:00", "18:00"])}>Use business hours</button>} />
        </CForm.Item>
        <button type="submit">Save window</button>
      </CForm>
      <p>Saved <output>{saved}</output></p>
    </section>
  );
}
