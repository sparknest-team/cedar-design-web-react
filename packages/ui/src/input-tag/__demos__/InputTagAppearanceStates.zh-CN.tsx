import { useState } from "react";

export default function InputTagAppearanceStates() {
  const [suppress, setSuppress] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CInputTag aria-label="小号标签" size="sm" defaultValue={["普通"]} />
      <CInputTag aria-label="只读标签" size="lg" readOnly defaultValue={["只读"]} />
      <CInputTag aria-label="禁用标签" disabled defaultValue={["禁用"]} />
      <CCheckbox checked={suppress} onValueChange={(next) => setSuppress(next === true)}>
        覆盖继承的错误外观
      </CCheckbox>
      <CForm.Item validateStatus="danger" help="请复核标签。">
        <CInputTag
          aria-label="待复核标签"
          defaultValue={["待复核"]}
          status={suppress ? "default" : undefined}
          aria-invalid="grammar"
        />
      </CForm.Item>
    </CSpace>
  );
}
