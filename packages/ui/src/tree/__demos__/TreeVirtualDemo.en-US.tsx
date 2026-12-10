import { useRef } from "react";
import type { TreeInstance } from "@cedar-design/ui-react/tree";

const stores = Array.from({ length: 200 }, (_, index) => ({
  value: index + 1,
  label: `Store ${index + 1}`,
}));

export default function StoreDirectory() {
  const tree = useRef<TreeInstance>(null);
  return <>
    <button type="button" onClick={() => tree.current?.scrollIntoView({ value: 180, align: "top" })}>
      Go to store 180
    </button>
    <CTree ref={tree} aria-label="Store directory" data={stores}
      virtualListProps={{ height: 160, estimatedSize: 32, buffer: 2 }} />
  </>;
}
