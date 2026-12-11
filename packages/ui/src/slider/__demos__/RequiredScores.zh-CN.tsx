import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

const requiredEmptyValues = [0];

export default function RequiredScores() {
  const [priority, setPriority] = useState<SliderModelValue>(0);
  const [rating, setRating] = useState<number | null>(0);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="必填评分">
      <CForm model={{ priority, rating }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([priority, rating].join(" / "))}>
        <CForm.Item field="priority" label="配送优先级" required validateTrigger={[]}>
          <CSlider ariaLabel="配送优先级" value={priority} onValueChange={setPriority}
            min={0} max={5} showInput editMode="direct" emptyValues={requiredEmptyValues} />
        </CForm.Item>
        <CForm.Item field="rating" label="配送评分" required validateTrigger={[]}>
          <CRate ariaLabel="配送评分" value={rating} onValueChange={setRating}
            editMode="direct" emptyValues={requiredEmptyValues} />
        </CForm.Item>
        <CButton htmlType="submit">保存评分</CButton>
      </CForm>
      <p>已保存的分值 <output>{saved || "待填写"}</output></p>
    </section>
  );
}
