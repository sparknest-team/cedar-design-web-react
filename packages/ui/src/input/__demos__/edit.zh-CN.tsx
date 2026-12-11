import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useRef, useState } from "react";
import type { InputHandle } from "@cedar-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("小林");
  return (
    <CConfigProvider locale={cedarZhCN}>
      <button type="button" onClick={() => editor.current?.select()}>选中姓名</button>
      <CInput instanceRef={editor} aria-label="姓名" editMode="click" value={name} onChange={setName} />
      <p>已保存的姓名：{name}</p>
    </CConfigProvider>
  );
}
