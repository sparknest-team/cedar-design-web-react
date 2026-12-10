import { useState } from "react";

export default function ColorControlledPanel() {
  const [open, setOpen] = useState(false);
  const [keepOpen, setKeepOpen] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={keepOpen} onValueChange={next => setKeepOpen(next === true)}>
        保持调色面板打开
      </CCheckbox>
      <CColor aria-label="强调色" editMode="direct" open={open} popupContainer={false}
        defaultValue="#3C7EFF" showText onOpenChange={next => {
          if (next || !keepOpen) setOpen(next);
        }} />
    </CSpace>
  );
}
