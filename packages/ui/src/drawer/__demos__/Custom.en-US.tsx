import { useState } from "react";

export default function Custom() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<(string | number | boolean)[]>([]);
  return (
    <>
      <CCheckboxGroup
        value={hidden}
        onValueChange={value => setHidden(value ?? [])}
        options={["hide header", "hide footer", "hide cancel"]}
      />
      <div style={{ marginTop: 20 }}>
        <CButton status="primary" onClick={() => setOpen(true)}>Open Drawer</CButton>
      </div>
      <CDrawer
        open={open}
        onOpenChange={setOpen}
        title="Title"
        width={340}
        unmountOnClose
        header={hidden.includes("hide header") ? false : <span>Header and title</span>}
        footer={!hidden.includes("hide footer")}
        cancelButton={!hidden.includes("hide cancel")}
      >
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDrawer>
    </>
  );
}
