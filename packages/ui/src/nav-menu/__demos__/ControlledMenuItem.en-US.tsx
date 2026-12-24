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
    <>
      <CButton onClick={() => setAccepted((prev) => !prev)}>
        {accepted ? "Updates are accepted. Click to block." : "Updates are blocked. Click to accept."}
      </CButton>
      <CNavMenu aria-label="Controlled entry menu">
        <CNavMenuItem
          open={open}
          value={value}
          options={options}
          label="Controlled filtering"
          onOpenChange={updateOpen}
          onValueChange={updateValue}
        />
        <CNavMenuItem label="Disable trigger" disabled options={options} />
      </CNavMenu>
      <p>
        Selected: {value ?? "Not selected"}; Expand: {String(open)}
      </p>
    </>
  );
}
