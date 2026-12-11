import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const sites = [{ value: "north", label: "North depot" }, { value: "south", label: "South depot" }];

export default function SelectInteractionGuard() {
  const [value, setValue] = useState("north");
  const [state, setState] = useState<"editable" | "disabled" | "readonly">("editable");
  const [last, setLast] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <label>{"Field state"}{" "}
          <select value={state} onChange={event => {
            const next = event.currentTarget.value;
            if (next === "editable" || next === "disabled" || next === "readonly") setState(next);
          }}>
            <option value="editable">Editable</option>
            <option value="disabled">Disabled</option>
            <option value="readonly">Read only</option>
          </select>
        </label>
        <CSelect aria-label="Fallback delivery depot" editMode="direct" options={sites} value={value} onValueChange={next => setValue(typeof next === "string" ? next : "")}
          disabled={state === "disabled"} readOnly={state === "readonly"} onOpenChange={setLast} />
        <output aria-live="polite">{last ? "Menu open" : "Menu closed"}</output>
      </div>
    </CConfigProvider>
  );
}
