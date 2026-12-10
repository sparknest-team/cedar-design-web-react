import { useId, useState } from "react";

export default function SearchNativeForm() {
  const [submitted, setSubmitted] = useState("");
  const formId = useId();
  return (
    <form id={formId} onSubmit={event => {
      event.preventDefault();
      const entries = new FormData(event.currentTarget).getAll("ticket");
      setSubmitted(entries.join(", "));
    }}>
      <CSearch name="ticket" form={formId} label="工单关键词" defaultValue="R-218"
        recentSearches={["R-105", "R-218"]} />
      <CButton htmlType="submit">提交表单</CButton>
      <output aria-live="polite">{submitted || "—"}</output>
    </form>
  );
}
