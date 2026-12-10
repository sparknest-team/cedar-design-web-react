import { useRef, useState } from "react";
import type { NavMenuInstance, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const destinations: NavMenuOption[] = [
  { key: "head", label: "First stop" },
  ...Array.from({ length: 18 }, (_, index) => ({
    key: `stop-${index}`,
    label: `Stop ${index + 1}`,
  })),
  { key: "tail", label: "Final stop" },
];

export default function NavMenuScrollLifecycle() {
  const navigation = useRef<NavMenuInstance>(null);
  const [disabled, setDisabled] = useState(false);
  const [message, setMessage] = useState("");

  async function moveToTail() {
    await Promise.all([
      navigation.current?.scrollTo("head"),
      navigation.current?.scrollTo("tail"),
    ]);
    setMessage("Scroll request settled");
  }

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <CSpace wrap>
        <CButton size="sm" disabled={disabled} onClick={moveToTail}>
          Request first and final stops
        </CButton>
        <CButton
          size="sm"
          disabled={disabled}
          onClick={async () => {
            const pending = navigation.current?.scrollTo("head");
            setDisabled(true);
            await pending;
            setMessage("Navigation disabled");
          }}
        >
          Request first stop and disable
        </CButton>
        <CButton size="sm" disabled={!disabled} onClick={() => setDisabled(false)}>
          Enable navigation
        </CButton>
      </CSpace>
      <div style={{ maxHeight: 190, overflow: "auto", border: "1px solid var(--c-color-border-2)" }}>
        <CNavMenu
          ref={navigation}
          aria-label="Delivery stop navigation"
          disabled={disabled}
          options={destinations}
          defaultValue="head"
        />
      </div>
      {message && <p style={{ margin: 0 }}>{message}</p>}
    </div>
  );
}
