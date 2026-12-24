import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonAsyncAction() {
  const [completed, setCompleted] = useState(0);
  const [publishing, setPublishing] = useState(false);

  const publish = async () => {
    if (publishing) return;
    setPublishing(true);
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 800));
      setCompleted((value) => value + 1);
      Message.info("Published");
    } finally {
      setPublishing(false);
    }
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  return (
    <CSpace direction="column" align="flex-start">
      <CSplitButton
        buttonProps={{ loading: publishing }}
        onClick={publish}
        onSelect={handleSelect}
        content={
          <>
            <CMenuOption label="Save draft" value="draft" />
            <CMenuOption label="Save and publish" value="publish" />
            <CMenuOption label="Unavailable" value="restricted" disabled />
          </>
        }
      >
        Publish
      </CSplitButton>
      <span aria-live="polite">Completed: {completed}</span>
    </CSpace>
  );
}
