import { type ComponentRef, useCallback, useRef, useState } from "react";

const catalog = [
  { dataIndex: "warehouse", title: "Warehouse" },
  { dataIndex: "arrival", title: "Arrival date" },
];

async function searchColumns(keyword: string) {
  if (keyword.trim().toLowerCase() === "offline") {
    throw new Error("Search is unavailable. Try another query.");
  }
}

export default function CatalogRecovery() {
  const manager = useRef<ComponentRef<typeof CTableColumnManager>>(null);
  const failReload = useRef(false);
  const [error, setError] = useState("");
  const [reloaded, setReloaded] = useState(false);
  const loadOptions = useCallback(async () => {
    if (failReload.current) {
      throw new Error("The column catalog could not be reloaded.");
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
      // The error message comes from onLoadError.
    }
  }

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => void reload(true)}>
          Simulate a failed reload
        </CButton>
        <CButton size="sm" onClick={() => void reload(false)}>
          Reload columns
        </CButton>
      </CSpace>
      <CTableColumnManager
        ref={manager}
        inline
        loadOptions={loadOptions}
        placeholder="Search columns"
        remoteSearch={remoteSearch}
        onLoadError={(reason) => setError(reason instanceof Error ? reason.message : String(reason))}
      />
      {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}
      {reloaded && <p role="status" style={{ margin: 0 }}>Column catalog reloaded</p>}
    </CSpace>
  );
}
