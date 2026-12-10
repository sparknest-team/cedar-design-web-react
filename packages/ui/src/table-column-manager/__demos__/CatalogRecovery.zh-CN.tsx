import { type ComponentRef, useCallback, useRef, useState } from "react";

const catalog = [
  { dataIndex: "warehouse", title: "仓库" },
  { dataIndex: "arrival", title: "到达日期" },
];

async function searchColumns(keyword: string) {
  if (keyword.trim().toLowerCase() === "offline") {
    throw new Error("搜索暂时不可用，请换个关键词。");
  }
}

export default function CatalogRecovery() {
  const manager = useRef<ComponentRef<typeof CTableColumnManager>>(null);
  const failReload = useRef(false);
  const [error, setError] = useState("");
  const [reloaded, setReloaded] = useState(false);
  const loadOptions = useCallback(async () => {
    if (failReload.current) {
      throw new Error("暂时无法重新加载列目录。");
    }
    return catalog;
  }, []);
  const remoteSearch = useCallback((keyword: string) => {
    setError("");
    return searchColumns(keyword);
  }, []);

  async function reload(fail: boolean) {
    failReload.current = fail;
    setReloaded(false);
    setError("");
    try {
      await manager.current?.loadCatalog();
      setReloaded(true);
    } catch {
      // 加载失败消息由 onLoadError 显示。
    }
  }

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => void reload(true)}>
          模拟重载失败
        </CButton>
        <CButton size="sm" onClick={() => void reload(false)}>
          重新加载列目录
        </CButton>
      </CSpace>
      <CTableColumnManager
        ref={manager}
        inline
        loadOptions={loadOptions}
        placeholder="搜索列"
        remoteSearch={remoteSearch}
        onLoadError={(reason) => setError(reason instanceof Error ? reason.message : String(reason))}
      />
      {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}
      {reloaded && <p role="status" style={{ margin: 0 }}>列目录已重新加载</p>}
    </CSpace>
  );
}
