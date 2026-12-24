import { useId, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

export default function SearchNativeForm() {
  const uid = useId();
  const formId = "native-search-form-" + uid;
  const inputId = "native-search-query-" + uid;
  const helpId = "native-search-help-" + uid;
  const formRef = useRef<FormInstance>(null);
  const [query, setQuery] = useState<string | null>("report");
  const [waiting, setWaiting] = useState(false);
  const [loadingMode, setLoadingMode] = useState<"default" | "line">("default");
  const [searchEvents, setSearchEvents] = useState(0);
  const [submitted, setSubmitted] = useState<[string, FormDataEntryValue][]>([]);

  function handleSubmit() {
    if (waiting || !formRef.current) return;
    setSubmitted([...new FormData(formRef.current).entries()]);
  }

  return (
    <section>
      <p>输入关键词或选择历史记录后提交表单。</p>
      <CSpace wrap>
        <CButton htmlType="button" onClick={() => setWaiting((prev) => !prev)}>
          切换等待
        </CButton>
        <CButton
          htmlType="button"
          onClick={() =>
            setLoadingMode((prev) => (prev === "default" ? "line" : "default"))
          }
        >
          切换加载布局
        </CButton>
      </CSpace>
      <CForm ref={formRef} id={formId} layout="vertical" onSubmit={handleSubmit}>
        <CSearch
          value={query}
          onValueChange={setQuery}
          label="关键词"
          recentSearches={["report", "invoice"]}
          loading={waiting}
          loadingMode={loadingMode}
          id={inputId}
          name="keyword"
          form={formId}
          required
          aria-describedby={helpId}
          onSearch={() => setSearchEvents((count) => count + 1)}
        />
        <p id={helpId}>输入即时更新；HTML 必填校验关联此表单。</p>
        <div>
          <CButton htmlType="submit" disabled={waiting}>
            记录原生表单
          </CButton>
        </div>
      </CForm>
      <p>阅读预览</p>
      <CSearch
        value={query}
        readPretty
        loading={waiting}
        loadingMode={loadingMode}
      />
      <pre style={{ maxWidth: "100%", overflowX: "auto" }} role="status">
        {JSON.stringify({ submitted, searchEvents, query, waiting, loadingMode })}
      </pre>
    </section>
  );
}
