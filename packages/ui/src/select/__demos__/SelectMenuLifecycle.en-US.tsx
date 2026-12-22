import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
const options = Array.from(
  { length: 200 },
  (_, index) => "Item " + (index + 1),
);
export default function SelectMenuLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<DemoSelectValue>("Item 101");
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
