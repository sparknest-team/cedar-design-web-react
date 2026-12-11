import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Home", icon: <CIconApps /> },
  {
    key: "products",
    label: "Products and services",
    icon: <CIconApps />,
    children: [
      { key: "cloud", label: "Cloud server" },
      { key: "storage", label: "Object storage" },
      { key: "database", label: "Database", disabled: true },
      { key: "advanced", label: "Advanced service", children: [{ key: "compute", label: "Elastic compute" }] },
    ],
  },
  {
    key: "solutions",
    label: "Solutions",
    children: [
      { key: "enterprise", label: "Enterprise services" },
      { key: "retail", label: "Smart retail" },
    ],
  },
  { key: "about", label: "About us", extra: "New" },
];

export default function ControlProjectNavigation() {
  const [selected, setSelected] = useState<NavMenuKey | null>(0);
  const [expanded, setExpanded] = useState<NavMenuKey[]>([]);
  const [acceptUpdates, setAcceptUpdates] = useState(true);
  const [lastRequest, setLastRequest] = useState("No action yet");

  function select(key: NavMenuKey) {
    setLastRequest(`Request selection: ${key}`);
    if (acceptUpdates) setSelected(key);
  }

  function expand(keys: NavMenuKey[]) {
    setLastRequest(`Request expansion: ${keys.join(", ") || "None"}`);
    if (acceptUpdates) setExpanded(keys);
  }

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <CButton onClick={() => setAcceptUpdates((prev) => !prev)}>
        {acceptUpdates ? "Updates are accepted. Click to block." : "Updates are blocked. Click to accept."}
      </CButton>
      <CNavMenu
        aria-label="Controlled navigation menu"
        options={options}
        value={selected}
        expandedKeys={expanded}
        onValueChange={select}
        onExpandedKeysChange={expand}
        style={{ width: 240, maxWidth: "100%" }}
      />
      <p aria-live="polite" style={{ margin: 0 }}>
        {lastRequest}; Actual selection: {String(selected)}; Actually expanded: {expanded.join(", ") || "None"}
      </p>
    </div>
  );
}
