import { useCallback, useRef, useState } from "react";

type RouteNode = {
  value?: string | number;
  label?: string;
  isLeaf?: boolean;
  children?: readonly RouteNode[];
};

export default function TreeSelectLoadedSearch() {
  const [data] = useState<RouteNode[]>(() => [{ value: "coastal", label: "沿海线路", isLeaf: false }]);
  const [error, setError] = useState("");
  const attempts = useRef(0);
  const loadMore = useCallback(async (node: RouteNode) => {
    attempts.current += 1;
    await new Promise<void>((resolve) => setTimeout(resolve, 200));
    if (attempts.current === 1) throw new Error("线路暂时无法加载，请再次展开后重试。");
    node.children = [
      { value: "dock", label: "7 号码头", isLeaf: true },
      { value: "depot", label: "12 号仓库", isLeaf: true },
    ];
    setError("");
  }, []);

  return (
    <CSpace direction="column" size={8}>
      <CTreeSelect
        aria-label="发运地点"
        data={data}
        loadMore={loadMore}
        onLoadError={(cause) => setError(cause instanceof Error ? cause.message : "线路暂时无法加载，请再次展开后重试。")}
        selectable="leaf"
        filterable
      />
      <p role="status" style={{ margin: 0 }}>{error}</p>
    </CSpace>
  );
}
