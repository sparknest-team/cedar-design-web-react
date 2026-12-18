import { useState } from "react";

export default function InputTagAppearanceStates() {
  const [suppress, setSuppress] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CInputTag aria-label="Small tags" size="sm" defaultValue={["Regular"]} />
      <CInputTag aria-label="Read-only tags" size="lg" readOnly defaultValue={["Read only"]} />
      <CInputTag aria-label="Disabled tags" disabled defaultValue={["Disabled"]} />
      <CCheckbox checked={suppress} onValueChange={(next) => setSuppress(next === true)}>
        Override inherited error appearance
      </CCheckbox>
      <CForm.Item validateStatus="danger" help="Review the tags.">
        <CInputTag
          aria-label="Tags for review"
          defaultValue={["Review"]}
          status={suppress ? "default" : undefined}
          aria-invalid="grammar"
        />
      </CForm.Item>
    </CSpace>
  );
}
