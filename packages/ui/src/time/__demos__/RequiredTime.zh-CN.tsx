import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function RequiredTime() {
  const [time, setTime] = useState<TimeModelValue>("09:30");
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="必填时间与自定义空值">
      <CForm model={{ time }} emptyValues={[null]} onSubmitSuccess={() => setSaved(String(time ?? ""))}>
        <CForm.Item field="time" label="取件时间" required validateTrigger={[]}>
          <CTime value={time} onValueChange={setTime} editMode="direct" inputEditable format="HH:mm"
            clearable emptyValues={[0]} emptyValue={0} />
        </CForm.Item>
        <button type="submit">保存时间</button>
      </CForm>
      <p>当前模型 <output>{String(time ?? "")}</output></p>
      <p>已保存时间 <output>{saved}</output></p>
    </section>
  );
}
