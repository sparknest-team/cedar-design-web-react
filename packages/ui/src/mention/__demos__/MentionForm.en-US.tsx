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
        <label htmlFor={messageId}>Message</label>
      </form>
      <CMention id={messageId} type="textarea" form={formId} name="message" required options={["Alice"]} />
      <div>
        <CButton htmlType="submit" form={formId}>
          Send message
        </CButton>
      </div>
      <p role="status" style={{ whiteSpace: "pre-wrap", margin: 0 }}>
        {submitted && "Sent: " + submitted}
      </p>
    </CSpace>
  );
}
