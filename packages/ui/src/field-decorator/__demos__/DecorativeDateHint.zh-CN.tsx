import { useState } from "react";

export default function DecorativeDateHint() {
  const [hint, setHint] = useState(true);
  return (
    <section>
      <CCheckbox checked={hint} onValueChange={checked => setHint(checked === true)}>
        浮动日期提示
      </CCheckbox>
      <CDate editMode="direct" hint={hint} placeholder="选择日期" aria-label="到达日期" />
    </section>
  );
}
