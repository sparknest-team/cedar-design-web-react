import { useState } from "react";

export default function NestedEditor() {
  const [disabled, setDisabled] = useState(false);
  return <section>
    <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>
      Lock the inner panes
    </CCheckbox>
    <CSplit ariaLabel="Resize navigation" defaultSize="30%" min="60px" max="55%"
      style={{ height: 224, border: "1px solid currentColor" }}
      first={<nav aria-label="Chapters">Chapter 2</nav>}
      second={
        <CSplit orientation="vertical" disabled={disabled} defaultSize="45%" min="48px" max="72%"
          ariaLabel="Resize draft" style={{ height: "100%" }}
          resizeTriggerIcon={<span aria-hidden="true">↕</span>}
          first={<div style={{ display: "grid", gap: 4 }}><span>Edit draft</span><CInput size="sm" aria-label="Edit draft" defaultValue="Dispatch notes" /></div>}
          second={<article>Preview pane</article>} />
      } />
  </section>;
}
