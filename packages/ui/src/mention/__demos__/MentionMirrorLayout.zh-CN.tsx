import { useState } from "react";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function MentionMirrorLayout() {
  const [show, setShow] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const [message, setMessage] = useState<string | null>("交接完成，下一班请关注事项。\n@");
  return (
    <CSpace direction="column" size={8}>
      <CCheckbox checked={show} onValueChange={(next) => setShow(next === true)}>
        显示多行输入框
      </CCheckbox>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        缩窄输入框
      </CCheckbox>
      <div style={{ width: narrow ? 280 : 540, maxWidth: "100%" }}>
        {show && (
          <CMention
            type="textarea"
            options={people}
            aria-label="交接记录"
            value={message}
            onValueChange={setMessage}
          />
        )}
      </div>
    </CSpace>
  );
}
