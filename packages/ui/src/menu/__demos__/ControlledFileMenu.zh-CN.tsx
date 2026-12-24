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
        {open ? "关闭菜单" : "打开菜单"}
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
        <CButton>菜单触发器</CButton>
      </CMenu>
    </CSpace>
  );
}
