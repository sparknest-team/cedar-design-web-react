import { useCallback, useRef, useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

export default function TreeLoadRetry() {
  const [data] = useState<TreeNodeData[]>(() => [
    { value: "engineering", label: "工程团队", isLeaf: false },
  ]);
  const attempts = useRef(0);
  const [error, setError] = useState("");
  const loadMore = useCallback(async (node: TreeNodeData) => {
    attempts.current += 1;
    setError("");
    await new Promise<void>(resolve => window.setTimeout(resolve, 240));
    if (attempts.current === 1) {
      throw new Error("团队目录暂时不可用，请再次展开工程团队重试。");
    }
    node.children = [
      { value: "platform", label: "平台组", isLeaf: true },
      { value: "product", label: "产品组", isLeaf: true },
    ];
  }, []);

  return (
    <div>
      <CTree aria-label="团队目录" data={data} loadMore={loadMore}
        onLoadError={reason => setError(reason instanceof Error ? reason.message : String(reason))} />
      {error && <p role="status">{error}</p>}
    </div>
  );
}
