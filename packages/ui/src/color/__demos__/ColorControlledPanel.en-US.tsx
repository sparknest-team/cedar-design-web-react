import { useState } from "react";

export default function ColorControlledPanel() {
  const [open, setOpen] = useState(false);
  const [keepOpen, setKeepOpen] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={keepOpen} onValueChange={next => setKeepOpen(next === true)}>
        Keep the panel open
      </CCheckbox>
      <CColor aria-label="Accent color" editMode="direct" open={open} popupContainer={false}
        defaultValue="#3C7EFF" showText onOpenChange={next => {
          if (next || !keepOpen) setOpen(next);
        }} />
    </CSpace>
  );
}
