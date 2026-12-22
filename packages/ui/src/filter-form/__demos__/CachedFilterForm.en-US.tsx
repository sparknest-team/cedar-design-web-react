import { Activity, useId, useLayoutEffect, useRef, useState, type KeyboardEventHandler } from "react";

function QueryEditor({ id, value, onChange, onKeyUp, capture }: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onKeyUp: KeyboardEventHandler<HTMLInputElement>;
  capture: (commit: (value: string) => void) => void;
}) {
  useLayoutEffect(() => { capture(onChange); }, [capture, onChange]);
  return <CInput id={id} value={value} onKeyUp={onKeyUp}
    onValueChange={next => onChange(next ?? "")} />;
}

export default function CachedFilterForm() {
  const queryId = useId();
  const queuedEdit = useRef<(value: string) => void>(undefined);
  const [visible, setVisible] = useState(true);
  const [query, setQuery] = useState("Current week");
  const [submitted, setSubmitted] = useState("—");

  return (
    <section aria-label="Cached filter editor">
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => setVisible(value => !value)}>
          {visible ? "Hide filters" : "Show filters"}
        </CButton>
        <CButton size="sm" disabled={visible} onClick={() => queuedEdit.current?.("Late suggestion")}>
          Deliver queued result
        </CButton>
      </CSpace>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CFilterForm collapsible={false} cols={1} defaultValue={{ query: "Current week" }}
          fields={[{ field: "query", label: "Keyword", component: QueryEditor,
            formItemProps: { htmlFor: queryId },
            props: { id: queryId, capture: (commit: (value: string) => void) => { queuedEdit.current = commit; } } }]}
          onValueChange={model => setQuery(String(model.query))}
          onChange={model => setSubmitted(String(model.query))} />
      </Activity>
      <p>Draft query <output aria-label="Draft query">{query}</output></p>
      <p>Submitted query <output aria-label="Submitted query">{submitted}</output></p>
    </section>
  );
}
