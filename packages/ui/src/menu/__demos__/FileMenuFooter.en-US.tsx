import { useRef, useState } from "react";
import type { MenuInstance } from "@cedar-design/ui-react/menu";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function FileMenuFooter() {
  const menu = useRef<MenuInstance>(null);
  const saved = useRef<MenuInstance | null>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const readStatus = () => setOpen(saved.current?.computedOpen ?? null);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CSpace wrap size={8}>
          <CButton size="sm" onClick={() => { saved.current = menu.current; }}>Save menu instance</CButton>
          <CButton size="sm" onClick={readStatus}>Read menu status</CButton>
        </CSpace>
        <CMenu ref={menu} options={actions} footer={
          <div style={{ padding: 8 }}>
            <CButton size="xs" onClick={() => { menu.current?.close(); menu.current?.focusReference(); }}>
              Close actions
            </CButton>
            <CButton size="xs" onClick={readStatus}>Read status from menu</CButton>
          </div>
        }>
          <CButton>File actions</CButton>
        </CMenu>
        <output aria-live="polite">{open === null ? "Status unread" : open ? "Menu open" : "Menu closed"}</output>
      </div>
    </CConfigProvider>
  );
}
