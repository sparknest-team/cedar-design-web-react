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
        <CButton onClick={() => show("footer")}>Hide Footer</CButton>
        <CButton onClick={() => show("title")}>Hide Title</CButton>
        <CButton onClick={() => show("body")}>Custom Body</CButton>
        <CButton onClick={() => show("unmount")}>Unmount on Close</CButton>
      </CSpace>
      <CDialog open={open} onOpenChange={setOpen} footer={mode !== "footer"} hideTitle={mode === "title"}
        aria-label={mode === "title" ? "Dialog without a visible title" : undefined}
        status={mode === "title" ? "warning" : mode === "unmount" ? undefined : "info"} unmountOnClose={mode === "unmount"}
        title={mode === "footer" ? "Read Only" : mode === "body" ? "Custom Body" : "Unmount on Close"}
        messageAlign={mode === "body" ? "center" : undefined}
        bodyStyle={mode === "body" ? { padding: "16px 20px", background: "rgba(22, 93, 255, 0.08)", borderRadius: 8, fontWeight: 500 } : undefined}>
        {mode === "footer" && "This dialog intentionally has no footer actions."}
        {mode === "title" && "Use aria-label when the visible title is hidden."}
        {mode === "body" && "The body supports custom alignment, classes, and inline styles."}
        {mode === "unmount" && "This content is removed from the DOM after the close transition."}
      </CDialog>
    </>
  );
}
