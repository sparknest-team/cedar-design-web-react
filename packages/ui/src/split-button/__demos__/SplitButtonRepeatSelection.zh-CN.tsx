import { useState } from "react";

export default function SplitButtonRepeatSelection() {
  const [copies, setCopies] = useState(0);
  return (
    <CSpace align="center" size={12}>
      <CSplitButton popupContainer={false} placement="bottom-start" hideOnSelect={false}
        triggerButtonProps={{ "aria-label": "打开重复操作菜单" }}
        onSelect={() => setCopies(value => value + 1)}
        content={<>
          <CMenuOption value="copy">另存副本</CMenuOption>
          <CMenuOption value="blocked" disabled>不可用选项</CMenuOption>
        </>}>
        导出
      </CSplitButton>
      <output aria-live="polite">副本数 {copies}</output>
    </CSpace>
  );
}
