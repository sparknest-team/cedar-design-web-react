import { useState } from "react";
import type { SwitchValue } from "@cedar-design/ui-react/switch";

export default function DeliveryEditor() {
  const [setting, setSetting] = useState<SwitchValue | null>(null);
  return (
    <section>
      <CSwitch aria-label="配送通知" editMode="click" clearable emptyValue={null}
        emptyText="未设置" checkedValue="已开启" uncheckedValue="已关闭"
        value={setting} onValueChange={setSetting} />
      <p>当前设置</p>
      <CSwitch readPretty aria-label="当前设置" emptyText="未设置" value={setting} />
    </section>
  );
}
