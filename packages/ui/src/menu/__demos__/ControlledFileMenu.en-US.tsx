import { useState } from "react";

export default function ControlledFileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <CSpace direction="column">
      <CButton
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation();
          setOpen((prev) => !prev);
        }}
      >
        {open ? "Close menu" : "Open menu"}
      </CButton>
      <CMenu
        open={open}
        onOpenChange={setOpen}
        content={
          <>
            <CMenuOption label="Option 1" />
            <CMenuOption label="Option 2" />
          </>
        }
      >
        <CButton>Menu trigger</CButton>
      </CMenu>
    </CSpace>
  );
}
