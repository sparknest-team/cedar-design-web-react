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
      }}>打开配送备注</CButton>
      <output>关闭请求 {requests}</output>
      <CDialog open={open} onOpenChange={setOpen} title="配送备注" beforeClose={beforeClose}
        closeButtonAriaLabel="关闭配送备注">
        <div style={{ display: "grid", gap: 4 }}>
          <span>备注编辑器</span>
          <CInput aria-label="备注编辑器" onKeyDown={event => {
            if (event.key === "Escape" && editorOwnsEscape) event.preventDefault();
          }} />
        </div>
        <p>
          <CCheckbox checked={editorOwnsEscape}
            onValueChange={checked => setEditorOwnsEscape(checked === true)}>
            编辑器接管 Escape
          </CCheckbox>
        </p>
      </CDialog>
    </section>
  );
}
