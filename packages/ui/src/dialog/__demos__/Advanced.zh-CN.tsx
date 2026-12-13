import { useState } from "react";

export default function Advanced() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"footer" | "title" | "body" | "unmount">("footer");
  function show(next: typeof mode) {
    setMode(next);
    setOpen(true);
  }
  return (
    <>
      <CSpace>
        <CButton onClick={() => show("footer")}>隐藏底部</CButton>
        <CButton onClick={() => show("title")}>隐藏标题</CButton>
        <CButton onClick={() => show("body")}>自定义正文</CButton>
        <CButton onClick={() => show("unmount")}>关闭后卸载</CButton>
      </CSpace>
      <CDialog open={open} onOpenChange={setOpen} footer={mode !== "footer"} hideTitle={mode === "title"}
        aria-label={mode === "title" ? "没有可见标题的对话框" : undefined}
        status={mode === "title" ? "warning" : mode === "unmount" ? undefined : "info"} unmountOnClose={mode === "unmount"}
        title={mode === "footer" ? "只读" : mode === "body" ? "自定义正文" : "关闭后卸载"}
        messageAlign={mode === "body" ? "center" : undefined}
        bodyStyle={mode === "body" ? { padding: "16px 20px", background: "rgba(22, 93, 255, 0.08)", borderRadius: 8, fontWeight: 500 } : undefined}>
        {mode === "footer" && "这个对话框没有底部操作。"}
        {mode === "title" && "隐藏可见标题时，使用 aria-label 提供名称。"}
        {mode === "body" && "正文支持自定义对齐、类名和内联样式。"}
        {mode === "unmount" && "关闭动画结束后，内容会从 DOM 中移除。"}
      </CDialog>
    </>
  );
}
