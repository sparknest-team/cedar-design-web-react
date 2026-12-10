import { useCallback, useRef, useState } from "react";

type RouteNode = {
  value?: string | number;
  label?: string;
  isLeaf?: boolean;
  children?: readonly RouteNode[];
};

export default function TreeSelectLoadedSearch() {
  const [data] = useState<RouteNode[]>(() => [{ value: "coastal", label: "Coastal routes", isLeaf: false }]);
  const [error, setError] = useState("");
  const attempts = useRef(0);
  const loadMore = useCallback(async (node: RouteNode) => {
    attempts.current += 1;
    await new Promise<void>((resolve) => setTimeout(resolve, 200));
    if (attempts.current === 1) throw new Error("Routes are temporarily unavailable. Expand the branch to retry.");
    node.children = [
      { value: "dock", label: "Dock 7", isLeaf: true },
      { value: "depot", label: "Depot 12", isLeaf: true },
    ];
    setError("");
  }, []);

  return (
    <CSpace direction="column" size={8}>
      <CTreeSelect
        aria-label="Dispatch point"
        data={data}
        loadMore={loadMore}
        onLoadError={(cause) =>
          setError(cause instanceof Error ? cause.message : "Routes are temporarily unavailable. Expand the branch to retry.")
        }
        selectable="leaf"
        filterable
      />
      <p role="status" style={{ margin: 0 }}>{error}</p>
    </CSpace>
  );
}
