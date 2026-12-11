import { useState } from "react";

export default function SplitButtonControlledMenu() {
  const [accept, setAccept] = useState(false);
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>接受菜单请求</CCheckbox>
        <CButton size="sm" onClick={event => { event.stopPropagation(); setOpen(value => !value); }}>直接切换菜单</CButton>
      </CSpace>
      <CSpace align="center" size={12}>
        <CSplitButton open={open} onOpenChange={next => {
          setRequested(next);
          if (accept) setOpen(next);
        }}
          triggerButtonProps={{ "aria-label": "更多导出选项" }}
          content={<CMenuOption value="csv">导出 CSV</CMenuOption>}>
          导出
        </CSplitButton>
        <output aria-live="polite">当前 {String(open)} · 请求 {String(requested)}</output>
      </CSpace>
    </CSpace>
  );
}
