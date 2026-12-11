import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeForm() {
  const [window, setWindow] = useState<TimeRangeModelValue>([]);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="时间范围自动标签">
      <CForm model={{ window }} onSubmitSuccess={() => setSaved(window?.join(" – ") ?? "")}>
        <CForm.Item field="window" label="取件时段" required validateTrigger={[]}>
          <CTimeRange value={window} onValueChange={setWindow} emptyValues={[null]} editMode="direct" inputEditable format="HH:mm"
            placeholder={["开始时间", "结束时间"]}
            suffix={<button type="button" onClick={() => setWindow(["09:00", "18:00"])}>填入营业时段</button>} />
        </CForm.Item>
        <button type="submit">保存时段</button>
      </CForm>
      <p>已保存 <output>{saved}</output></p>
    </section>
  );
}
