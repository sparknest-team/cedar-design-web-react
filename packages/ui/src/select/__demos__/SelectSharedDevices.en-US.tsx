import { useEffect, useState } from "react";
import type { SelectOption } from "@cedar-design/ui-react/select";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const inventory: SelectOption[] = [{ value: "north", label: "North relay" }, { value: "south", label: "South relay" }];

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

  return <CConfigProvider locale={cedarEnUS}>
    <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
      <button type="button" onClick={() => setRevision(current => current + 1)}>{"Reload both fields"}</button>
      <CSelect editMode="direct" aria-label="Primary relay" filterable defaultValue="north" options={options} loading={loading} />
      <CSelect editMode="direct" aria-label="Secondary relay" filterable defaultValue="south" options={options} loading={loading} />
      <output>{loading ? "Loading the shared catalog" : "Catalog revision" + " " + (loadedRevision + 1)}</output>
    </div>
  </CConfigProvider>;
}
