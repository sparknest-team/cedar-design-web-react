import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const stops = ["North depot", "River terminal"];

const loadStops = (query: string, { signal }: { signal: AbortSignal }) => new Promise<string[]>(resolve => {
  const finish = () => {
    signal.removeEventListener("abort", cancel);
    resolve(stops.filter(stop => stop.toLowerCase().includes(query.toLowerCase())));
  };
  const cancel = () => {
    clearTimeout(timer);
    resolve([]);
  };
  const timer = setTimeout(finish, 300);
  if (signal.aborted) cancel();
  else signal.addEventListener("abort", cancel, { once: true });
});

export default function ReopenDirectorySearch() {
  const [value, setValue] = useState<string | null>("Depot");
  return <CConfigProvider locale={cedarEnUS}>
    <section>
      <CAutoComplete aria-label="Delivery stop" editMode="click" value={value}
        options={loadStops} shouldOpen={() => true} needConfirm onValueChange={setValue} />
      <output aria-label="Saved stop">{value}</output>
    </section>
  </CConfigProvider>;
}
