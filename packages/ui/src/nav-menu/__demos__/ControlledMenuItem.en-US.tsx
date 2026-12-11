import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Any" },
  { key: "design", label: "Design" },
  { key: "disabled", label: "Disabled item", disabled: true },
];

export default function ControlledMenuItem() {
  const [accepted, setAccepted] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<NavMenuKey | null>(null);

  function updateOpen(next: boolean) {
    if (accepted) setOpen(next);
  }

  function updateValue(next: NavMenuKey | null) {
    if (accepted) setValue(next);
  }

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <CButton onClick={() => setAccepted((prev) => !prev)}>
        {accepted ? "Updates are accepted. Click to block." : "Updates are blocked. Click to accept."}
      </CButton>
      <CNavMenu aria-label="Controlled entry menu" style={{ width: 240, maxWidth: "100%" }}>
        <CNavMenuItem
          open={open}
          value={value}
          options={options}
          label="Controlled filtering"
          onOpenChange={updateOpen}
          onValueChange={updateValue}
        />
        <CNavMenuItem label="Disabled trigger" disabled options={options} />
      </CNavMenu>
      <p style={{ margin: 0 }}>
        Selected: {value ?? "Not selected"}; Expanded: {String(open)}
      </p>
    </div>
  );
}
