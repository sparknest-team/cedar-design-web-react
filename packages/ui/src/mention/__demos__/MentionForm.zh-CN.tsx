import { useId, useState } from "react";

export default function MentionForm() {
  const formId = useId();
  const messageId = useId();
  const [submitted, setSubmitted] = useState("");

  return (
    <CSpace direction="column" size={12}>
      <form
        id={formId}
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(String(new FormData(event.currentTarget).get("message") ?? ""));
        }}
      >
        <label htmlFor={messageId}>留言</label>
      </form>
      <CMention id={messageId} type="textarea" form={formId} name="message" required options={["小林"]} />
      <div>
        <CButton htmlType="submit" form={formId}>
          提交留言
        </CButton>
      </div>
      <p role="status" style={{ whiteSpace: "pre-wrap", margin: 0 }}>
        {submitted && "已提交：" + submitted}
      </p>
    </CSpace>
  );
}
