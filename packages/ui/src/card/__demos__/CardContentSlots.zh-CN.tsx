import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardContentSlots() {
  const [pinned, setPinned] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCard title="待评审提案" headingLevel={3} subtitle="下一次评审"
        titleAction={<CCheckbox size="sm" checked={pinned} onValueChange={value => setPinned(value === true)}>置顶</CCheckbox>}
        description="整理当前的交付依赖。"
        topDivider bottomDivider footerAlign="start"
        footer={<output aria-live="polite">{pinned ? "已置顶" : "未置顶"}</output>}>
        评审涵盖时间安排和负责人。
      </CCard>
    </CConfigProvider>
  );
}
