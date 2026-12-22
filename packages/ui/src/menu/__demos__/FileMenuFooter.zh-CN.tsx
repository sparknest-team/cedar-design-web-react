import { useRef, useState } from "react";
import type { MenuInstance } from "@cedar-design/ui-react/menu";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function FileMenuFooter() {
  const menu = useRef<MenuInstance>(null);
  const saved = useRef<MenuInstance | null>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const readStatus = () => setOpen(saved.current?.computedOpen ?? null);
  return (
    <div>
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => { saved.current = menu.current; }}>保存菜单实例</CButton>
        <CButton size="sm" onClick={readStatus}>读取菜单状态</CButton>
      </CSpace>
      <CMenu ref={menu} options={actions} footer={
        <div style={{ padding: 8 }}>
          <CButton size="xs" onClick={() => { menu.current?.close(); menu.current?.focusReference(); }}>
            关闭操作菜单
          </CButton>
          <CButton size="xs" onClick={readStatus}>在菜单内读取状态</CButton>
        </div>
      }>
        <CButton>文件操作</CButton>
      </CMenu>
      <output aria-live="polite">{open === null ? "尚未读取" : open ? "菜单已打开" : "菜单已关闭"}</output>
    </div>
  );
}
