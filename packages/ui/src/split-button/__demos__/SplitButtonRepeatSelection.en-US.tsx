import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonRepeatSelection() {
  const [lastAction, setLastAction] = useState("");
  const handleSelect = (value: unknown, option: { label?: unknown }) => {
    setLastAction(String(value));
    Message.info(String(option.label));
  };

  return (
    <CSpace direction="column" align="flex-start">
      <CSplitButton
        placement="bottom-start"
        offsetY={8}
        popupMaxHeight={160}
        hideOnSelect={false}
        onClick={() => setLastAction("publish")}
        onSelect={handleSelect}
        content={
          <>
            <CMenuOption label="Save draft" value="draft" />
            <CMenuOption label="Save and publish" value="publish" />
            <CMenuOption label="Unavailable" value="restricted" disabled />
          </>
        }
      >
        Choose action
      </CSplitButton>
      <span aria-live="polite">Last action: {lastAction || "None"}</span>
      <span>
        The menu stays open for repeated selection. Click outside to close.
      </span>
    </CSpace>
  );
}
