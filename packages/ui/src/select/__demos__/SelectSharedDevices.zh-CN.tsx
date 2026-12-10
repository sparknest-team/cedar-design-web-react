import { useEffect, useState } from "react";
import type { SelectOption } from "@cedar-design/ui-react/select";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const inventory: SelectOption[] = [{ value: "north", label: "北区中继站" }, { value: "south", label: "南区中继站" }];

export default function SelectSharedDevices() {
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [revision, setRevision] = useState(0);
  const [loadedRevision, setLoadedRevision] = useState(-1);
  const loading = loadedRevision !== revision;

  useEffect(() => {
    const timer = setTimeout(() => {
      setOptions(inventory);
      setLoadedRevision(revision);
    }, 400);
    return () => clearTimeout(timer);
  }, [revision]);

  return <CConfigProvider locale={cedarZhCN}>
    <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
      <button type="button" onClick={() => setRevision(current => current + 1)}>{"重新加载两个字段"}</button>
      <CSelect editMode="direct" aria-label="主要中继站" filterable defaultValue="north" options={options} loading={loading} />
      <CSelect editMode="direct" aria-label="备用中继站" filterable defaultValue="south" options={options} loading={loading} />
      <output>{loading ? "正在加载共享目录" : "目录版本" + " " + (loadedRevision + 1)}</output>
    </div>
  </CConfigProvider>;
}
