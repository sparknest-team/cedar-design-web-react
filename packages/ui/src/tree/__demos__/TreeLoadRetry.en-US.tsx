import { useCallback, useRef, useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

export default function TreeLoadRetry() {
  const [data] = useState<TreeNodeData[]>(() => [
    { value: "engineering", label: "Engineering", isLeaf: false },
  ]);
  const attempts = useRef(0);
  const [error, setError] = useState("");
  const loadMore = useCallback(async (node: TreeNodeData) => {
    attempts.current += 1;
    setError("");
    await new Promise<void>(resolve => window.setTimeout(resolve, 240));
    if (attempts.current === 1) {
      throw new Error("The team directory is unavailable. Expand Engineering again to retry.");
    }
    node.children = [
      { value: "platform", label: "Platform", isLeaf: true },
      { value: "product", label: "Product", isLeaf: true },
    ];
  }, []);

  return (
    <div>
      <CTree aria-label="Team directory" data={data} loadMore={loadMore}
        onLoadError={reason => setError(reason instanceof Error ? reason.message : String(reason))} />
      {error && <p role="status">{error}</p>}
    </div>
  );
}
