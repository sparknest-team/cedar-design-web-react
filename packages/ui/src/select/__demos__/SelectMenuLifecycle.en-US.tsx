import { useState } from "react";
import type { SelectProps } from "@cedar-design/ui-react/select";
const options = Array.from(
  { length: 200 },
  (_, index) => "Item " + (index + 1),
);
export default function SelectMenuLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("Item 101");
  return (
    <div>
      <CButton onClick={() => setOpen((previous) => !previous)}>
        Open / close
      </CButton>
      <CButton onClick={() => setActive((previous) => !previous)}>
        Activate / deactivate
      </CButton>
      <p>
        Open the menu, navigate with Arrow keys, then close or deactivate. Old
        scrolling must not replay.
      </p>
      <div hidden={!active} style={{ display: active ? "contents" : "none" }}>
        <CSelect
          value={value}
          onValueChange={setValue}
          open={active && open}
          onOpenChange={(next) => {
            if (active) setOpen(next);
          }}
          options={options}
          style={{ width: 240 }}
          aria-label="Select an item"
        />
      </div>
    </div>
  );
}
