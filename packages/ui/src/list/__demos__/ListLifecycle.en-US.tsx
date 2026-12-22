import { Activity, useLayoutEffect, useRef, useState } from "react";
import type { ListInstance } from "@cedar-design/ui-react/list";

const rows = Array.from({ length: 100 }, (_, index) => ({
  key: index + 1,
  label: "Parcel" + " " + (index + 1),
}));

export default function ListLifecycle() {
  const list = useRef<ListInstance>(null);
  const [visible, setVisible] = useState(true);
  const [nextParcel, setNextParcel] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (visible && nextParcel !== null) {
      list.current?.scrollIntoView({ key: nextParcel, align: "top" });
    }
  }, [visible, nextParcel]);

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <CButton size="sm" onClick={() => { setNextParcel(null); setVisible(value => !value); }}>
          {visible ? "Hide list" : "Restore position"}
        </CButton>
        <CButton size="sm" disabled={!visible} onClick={() => list.current?.scrollIntoView({ key: 50 })}>
          Find parcel 50
        </CButton>
        <CButton size="sm" disabled={visible} onClick={() => { setNextParcel(80); setVisible(true); }}>
          Restore and find parcel 80
        </CButton>
      </div>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CList ref={list} data={rows}
          virtualListProps={{ height: 144, fixedSize: true, estimatedSize: 36, buffer: 1 }}
          renderItem={({ item, index }) => (
            <CListItem aria-posinset={index + 1} aria-setsize={rows.length} style={{ height: 36, minWidth: 480 }}>
              {item.label}
            </CListItem>
          )}
        />
      </Activity>
    </div>
  );
}
