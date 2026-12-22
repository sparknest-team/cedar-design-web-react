import { useState } from "react";

export default function ReadingPanes() {
  const [size, setSize] = useState<number | string>("180px");
  const [rtl, setRtl] = useState(false);
  return (
    <div>
      <CCheckbox checked={rtl} onValueChange={checked => setRtl(checked === true)}>RTL</CCheckbox>
      <CSplit dir={rtl ? "rtl" : "ltr"} size={size} onSizeChange={setSize} min="100px" max="75%"
        ariaLabel="Contents pane width" style={{ height: 120 }}
        first={<nav aria-label="Contents">Contents</nav>}
        second={<article>Chapter one</article>}
      />
      <output>Contents width {size}</output>
    </div>
  );
}
