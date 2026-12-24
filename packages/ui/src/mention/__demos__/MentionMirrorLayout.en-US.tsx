import { useState } from "react";

export default function MentionMirrorLayout() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [searches, setSearches] = useState(0);
  const [value, setValue] = useState<string | null>("First line\nSecond line\nThird line\n@al");

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <CSpace wrap>
        <CButton htmlType="button" onClick={() => setActive((prev) => !prev)}>
          Toggle visibility
        </CButton>
        <CButton htmlType="button" onClick={() => setMounted((prev) => !prev)}>
          Unmount / Mount
        </CButton>
        <CButton htmlType="button" onClick={() => setDisabled((prev) => !prev)}>
          Toggle disabled
        </CButton>
      </CSpace>
      <p>
        Search notifications: {searches}. Scroll the text area, type @al, hide
        and restore visibility, then continue typing to check caret alignment.
      </p>
      {mounted && (
        <div style={{ display: active ? undefined : "none" }}>
          <CMention
            value={value}
            onValueChange={setValue}
            type="textarea"
            disabled={disabled}
            options={["alice", "alex"]}
            aria-label="Multiline caret alignment"
            onSearch={() => setSearches((count) => count + 1)}
          />
        </div>
      )}
    </CSpace>
  );
}
