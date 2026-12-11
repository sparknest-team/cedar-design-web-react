import { useState } from "react";

export default function Draggable() {
  const [open, setOpen] = useState(false);
  const [draggable, setDraggable] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open drag example</CButton>
      <CDialog open={open} onOpenChange={setOpen} draggable={draggable} fullscreen={fullscreen} title="Drag title"
        onKeyDown={event => {
          const key = event.key.toLowerCase();
          if (key === "d" || key === "f") {
            event.preventDefault();
            if (key === "d") setDraggable(value => !value);
            else setFullscreen(value => !value);
          }
        }}>
        <p>Drag the title, press D to disable dragging or F for fullscreen, and reopen after closing.</p>
        <CSpace wrap>
          <CButton onClick={() => setDraggable(value => !value)}>{draggable ? "Disable drag" : "Enable drag"}</CButton>
          <CButton onClick={() => setFullscreen(value => !value)}>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</CButton>
        </CSpace>
        <p role="status">{draggable ? "Drag enabled" : "Drag stopped"}</p>
      </CDialog>
    </>
  );
}
