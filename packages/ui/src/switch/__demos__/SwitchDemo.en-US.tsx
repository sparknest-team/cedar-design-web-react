import { useState } from "react";

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(false);
  return <CSpace wrap>
    <CSwitch aria-label="Enable notifications" value={enabled} onValueChange={next => setEnabled(next === true)} />
    <output>{String(enabled)}</output>
    <CSwitch aria-label="Initially enabled" defaultValue={true} />
  </CSpace>;
}
