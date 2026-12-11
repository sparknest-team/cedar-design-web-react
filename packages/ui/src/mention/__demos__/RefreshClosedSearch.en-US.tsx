import { type ComponentRef, useCallback, useRef, useState } from "react";

const teammates = ["Alice Smith", "Ben Miller"];

export default function RefreshClosedSearch() {
  const field = useRef<ComponentRef<typeof CMention>>(null);
  const [request, setRequest] = useState({ query: "", count: 0 });
  const search = useCallback((query: string) => {
    setRequest((previous) => ({ query, count: previous.count + 1 }));
    return teammates.filter((teammate) => teammate.toLowerCase().includes(query.toLowerCase()));
  }, []);

  return (
    <CSpace direction="column" size={12}>
      <CMention
        ref={field}
        editMode="direct"
        aria-label="Find a teammate"
        placeholder="Type @al"
        options={search}
        minSearchLength={1}
      />
      <div>
        <CButton size="sm" variant="outline" onClick={() => void field.current?.refresh()}>
          Retry search
        </CButton>
      </div>
      <p role="status" style={{ margin: 0 }}>
        {request.query || "No search yet"} · Requests {request.count}
      </p>
    </CSpace>
  );
}
