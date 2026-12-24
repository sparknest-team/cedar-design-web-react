import { Activity, useCallback, useRef, useState } from "react";
import type { ListInstance } from "@cedar-design/ui-react/list";

const rows = Array.from({ length: 100 }, (_, key) => ({ key }));

export default function ListLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const retained = useRef<ListInstance | null>(null);

  const capture = useCallback((instance: ListInstance | null) => {
    if (instance) retained.current = instance;
  }, []);

  return (
    <div>
      <CSpace wrap size={8}>
        <CButton onClick={() => setActive(value => !value)}>Activate / deactivate</CButton>
        <CButton onClick={() => setMounted(value => !value)}>Mount / dispose cache</CButton>
        <CButton onClick={() => retained.current?.scrollIntoView({ key: 50, align: "top" })}>
          Retained command: row 51
        </CButton>
      </CSpace>
      <p>Inactive/disposed commands do nothing. Activation never replays them.</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CList
            ref={capture}
            data={rows}
            virtualListProps={{
              height: 100,
              fixedSize: true,
              estimatedSize: 20,
              buffer: 2,
              itemKey: "key",
            }}
            renderItem={({ item }) => <div style={{ height: 20 }}>{item.key + 1}</div>}
          />
        </Activity>
      )}
    </div>
  );
}
