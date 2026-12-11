import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useRef, useState } from "react";
import type { InputHandle } from "@cedar-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("Sam");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <button type="button" onClick={() => editor.current?.select()}>Select name</button>
      <CInput instanceRef={editor} aria-label="Name" editMode="click" value={name} onChange={setName} />
      <p>Saved name: {name}</p>
    </CConfigProvider>
  );
}
