import { useId, useState } from "react";

const popupProps = {
  placement: "top-start" as const,
  popupTranslate: [0, -8] as [number, number],
  popupContainer: false as const,
  clickOutsideToClose: false,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center">
        <CButton aria-describedby={noteId} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "关闭面板" : "打开面板"}
        </CButton>
        <CDateRange
          aria-label="透传配置示例"
          placeholder={["开始日期", "结束日期"]}
          defaultValue={["2026-12-04", "2026-12-05"]}
          editMode="direct"
          open={open}
          onOpenChange={setOpen}
          popupProps={popupProps}
        />
      </CSpace>
      <p id={noteId}>空间足够时，面板在字段上方留出 8 像素，并挂载在当前示例内。</p>
      <p role="status">顶层 open：{String(open)}；嵌套配置：向上展开并调整偏移。</p>
    </CSpace>
  );
}
