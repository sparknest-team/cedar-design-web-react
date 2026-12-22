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
  const [query, setQuery] = useState("本周");
  const [submitted, setSubmitted] = useState("—");

  return (
    <section aria-label="缓存筛选表单">
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => setVisible(value => !value)}>
          {visible ? "隐藏筛选" : "显示筛选"}
        </CButton>
        <CButton size="sm" disabled={visible} onClick={() => queuedEdit.current?.("迟到的建议")}>
          送达排队结果
        </CButton>
      </CSpace>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CFilterForm collapsible={false} cols={1} defaultValue={{ query: "本周" }}
          fields={[{ field: "query", label: "关键词", component: QueryEditor,
            formItemProps: { htmlFor: queryId },
            props: { id: queryId, capture: (commit: (value: string) => void) => { queuedEdit.current = commit; } } }]}
          onValueChange={model => setQuery(String(model.query))}
          onChange={model => setSubmitted(String(model.query))} />
      </Activity>
      <p>查询草稿 <output aria-label="查询草稿">{query}</output></p>
      <p>已提交查询 <output aria-label="已提交查询">{submitted}</output></p>
    </section>
  );
}
