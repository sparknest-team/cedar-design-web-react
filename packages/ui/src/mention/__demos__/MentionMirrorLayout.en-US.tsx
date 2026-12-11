import { useState } from "react";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function MentionMirrorLayout() {
  const [show, setShow] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const [message, setMessage] = useState<string | null>("Handover is complete. The next shift should review the following.\n@");
  return (
    <CSpace direction="column" size={8}>
      <CCheckbox checked={show} onValueChange={(next) => setShow(next === true)}>
        Show multiline field
      </CCheckbox>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        Narrow the field
      </CCheckbox>
      <div style={{ width: narrow ? 280 : 540, maxWidth: "100%" }}>
        {show && (
          <CMention
            type="textarea"
            options={people}
            aria-label="Handover log"
            value={message}
            onValueChange={setMessage}
          />
        )}
      </div>
    </CSpace>
  );
}
