import { useState } from "react";
import type { MenuOptionData } from "@cedar-design/ui-react/menu";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions: MenuOptionData[] = [
  { type: "group", label: "Sharing", children: [{ label: "Copy link", value: "copy" }] },
  { type: "divider" },
  { label: "Download", children: [
    { label: "Export document", value: "pdf", extra: "PDF" },
    { label: "Export data", value: "csv", disabled: true },
  ] },
];

export default function FileActionGroups() {
  const [last, setLast] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CMenu options={actions} submenuTrigger="click" onSelect={(_, option) => setLast(String(option.label))}>
          <CButton>File actions</CButton>
        </CMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </CConfigProvider>
  );
}
