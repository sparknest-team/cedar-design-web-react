import { useCallback, useState } from "react";
import type { DialogBeforeClose } from "@cedar-design/ui-react/dialog";

export default function DialogEscapeFromEditor() {
  const [open, setOpen] = useState(false);
  const [editorOwnsEscape, setEditorOwnsEscape] = useState(true);
  const [requests, setRequests] = useState(0);
  const beforeClose = useCallback<DialogBeforeClose>(() => {
    setRequests(count => count + 1);
    return true;
  }, []);

  return (
    <section>
      <CButton size="sm" onClick={() => {
        setEditorOwnsEscape(true);
        setRequests(0);
        setOpen(true);
      }}>Open delivery notes</CButton>
      <output>Close requests {requests}</output>
      <CDialog open={open} onOpenChange={setOpen} title="Delivery notes" beforeClose={beforeClose}
        closeButtonAriaLabel="Close delivery notes">
        <div style={{ display: "grid", gap: 4 }}>
          <span>Notes editor</span>
          <CInput aria-label="Notes editor" onKeyDown={event => {
            if (event.key === "Escape" && editorOwnsEscape) event.preventDefault();
          }} />
        </div>
        <p>
          <CCheckbox checked={editorOwnsEscape}
            onValueChange={checked => setEditorOwnsEscape(checked === true)}>
            Handle Escape in the editor
          </CCheckbox>
        </p>
      </CDialog>
    </section>
  );
}
