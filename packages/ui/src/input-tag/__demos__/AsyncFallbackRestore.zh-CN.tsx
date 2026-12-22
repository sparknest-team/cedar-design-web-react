import { useEffect, useRef, useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

const ids = ["shuai.meng", "xiaoming", "lisi"];
const directory = new Map<string, string>([
  ["shuai.meng", "孟帅"],
  ["xiaoming", "小明"],
  ["lisi", "李四"],
]);

export default function AsyncFallbackRestore() {
  const [values, setValues] = useState<TagSelection>(ids);
  const [saved, setSaved] = useState<TagSelection>(ids);
  const [names, setNames] = useState<ReadonlyMap<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(values) ? [...values] : values;
    setSaved(snapshot);
    setValues(snapshot);
    setNames(new Map());
    setGeneration((current) => current + 1);
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setNames(directory);
      setLoading(false);
    }, 1500);
  }

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>模拟保存后重新初始化：请求期间先显示 ID，姓名返回后自动更新。</p>
      <CInputTag
        key={generation}
        editMode="direct"
        aria-label="成员"
        value={values}
        onValueChange={setValues}
        readPretty={readPretty}
        fallbackOption={(value) => {
          const label = names.get(String(value));
          return label === undefined ? undefined : { value, label };
        }}
      />
      <CSpace wrap>
        <CButton onClick={saveAndReload}>模拟保存并重新加载</CButton>
        <CButton onClick={() => setReadPretty((current) => !current)}>
          {readPretty ? "切换到编辑态" : "切换到阅读态"}
        </CButton>
      </CSpace>
      <div role="status">{loading ? "正在加载姓名…" : "姓名已加载"}</div>
      <div>
        模拟保存值<code>{JSON.stringify(saved)}</code>
      </div>
    </CSpace>
  );
}
