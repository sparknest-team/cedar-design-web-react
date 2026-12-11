import { useState } from "react";
import type { SwitchValue } from "@cedar-design/ui-react/switch";

export default function DeliveryEditor() {
  const [setting, setSetting] = useState<SwitchValue | null>(null);
  return (
    <section>
      <CSwitch aria-label="Delivery updates" editMode="click" clearable emptyValue={null}
        emptyText="Not set" checkedValue="Enabled" uncheckedValue="Disabled"
        value={setting} onValueChange={setSetting} />
      <p>Current setting</p>
      <CSwitch readPretty aria-label="Current setting" emptyText="Not set" value={setting} />
    </section>
  );
}
