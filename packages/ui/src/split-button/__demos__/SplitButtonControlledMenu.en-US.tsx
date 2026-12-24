import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonControlledMenu() {
  const [open, setOpen] = useState(false);
  const publish = () => {
    Message.info("Published");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  return (
    <CSpace direction="column" align="flex-start">
      <CSpace wrap>
        <CButton
          onClick={(event) => {
            event.stopPropagation();
            setOpen(true);
          }}
        >
          Open menu
        </CButton>
        <CButton
          onClick={(event) => {
            event.stopPropagation();
            setOpen(false);
          }}
        >
          Close menu
        </CButton>
      </CSpace>
      <CSplitButton
        open={open}
        onOpenChange={setOpen}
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
      <span aria-live="polite">{open ? "Opened" : "Closed"}</span>
    </CSpace>
  );
}
