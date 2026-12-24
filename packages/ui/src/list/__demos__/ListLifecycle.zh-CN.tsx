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
        <CButton onClick={() => setActive(value => !value)}>停用与激活</CButton>
        <CButton onClick={() => setMounted(value => !value)}>卸载与挂载缓存</CButton>
        <CButton onClick={() => retained.current?.scrollIntoView({ key: 50, align: "top" })}>
          保留命令：定位第 51 行
        </CButton>
      </CSpace>
      <p>停用或卸载期间调用定位命令不会生效，重新激活时也不会重放旧命令。</p>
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
