import { useRef } from "react";
import type { TreeInstance } from "@cedar-design/ui-react/tree";

const stores = Array.from({ length: 200 }, (_, index) => ({
  value: index + 1,
  label: `门店 ${index + 1}`,
}));

export default function StoreDirectory() {
  const tree = useRef<TreeInstance>(null);
  return <>
    <button type="button" onClick={() => tree.current?.scrollIntoView({ value: 180, align: "top" })}>
      定位到第 180 家门店
    </button>
    <CTree ref={tree} aria-label="门店目录" data={stores}
      virtualListProps={{ height: 160, estimatedSize: 32, buffer: 2 }} />
  </>;
}
