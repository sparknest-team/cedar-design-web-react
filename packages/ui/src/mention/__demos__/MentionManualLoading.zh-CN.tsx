import { useState } from "react";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function MentionManualLoading() {
  const [message, setMessage] = useState<string | null>("");
  const [loading, setLoading] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={loading} onValueChange={(next) => setLoading(next === true)}>
        显示加载状态
      </CCheckbox>
      <CMention
        loading={loading}
        options={people}
        aria-label="团队联系人"
        placeholder="输入 @ 查找同事"
        value={message}
        onValueChange={setMessage}
      />
      <output aria-live="polite">{message}</output>
    </CSpace>
  );
}
