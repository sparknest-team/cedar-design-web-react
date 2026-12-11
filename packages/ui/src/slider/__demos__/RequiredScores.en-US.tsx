import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

const requiredEmptyValues = [0];

export default function RequiredScores() {
  const [priority, setPriority] = useState<SliderModelValue>(0);
  const [rating, setRating] = useState<number | null>(0);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Required scores">
      <CForm model={{ priority, rating }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([priority, rating].join(" / "))}>
        <CForm.Item field="priority" label="Delivery priority" required validateTrigger={[]}>
          <CSlider ariaLabel="Delivery priority" value={priority} onValueChange={setPriority}
            min={0} max={5} showInput editMode="direct" emptyValues={requiredEmptyValues} />
        </CForm.Item>
        <CForm.Item field="rating" label="Delivery rating" required validateTrigger={[]}>
          <CRate ariaLabel="Delivery rating" value={rating} onValueChange={setRating}
            editMode="direct" emptyValues={requiredEmptyValues} />
        </CForm.Item>
        <CButton htmlType="submit">Save scores</CButton>
      </CForm>
      <p>Saved scores <output>{saved || "Pending"}</output></p>
    </section>
  );
}
