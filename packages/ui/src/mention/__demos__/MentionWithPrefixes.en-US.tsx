import { useState } from "react";

const topics = [
  { value: "review", label: "Review" },
  { value: "release", label: "Release" },
];

export default function MentionWithPrefixes() {
  const [message, setMessage] = useState<string | null>("");
  const [prefix, setPrefix] = useState("");
  return (
    <CSpace direction="column" size={8}>
      <CMention
        atomic
        prefix={["@", "##"]}
        options={topics}
        aria-label="Release note"
        placeholder="Use @ or ## to find a suggestion"
        onSearch={(_, trigger) => setPrefix(trigger)}
        value={message}
        onValueChange={setMessage}
      />
      <output aria-live="polite">{prefix && `Current prefix: ${prefix} · ${message ?? ""}`}</output>
    </CSpace>
  );
}
