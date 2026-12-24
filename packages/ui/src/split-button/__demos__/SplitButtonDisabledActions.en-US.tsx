import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonDisabledActions() {
  const publish = () => {
    Message.info("Published");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };
  const menuItems = (
    <>
      <CMenuOption label="Save draft" value="draft" />
      <CMenuOption label="Save and publish" value="publish" />
      <CMenuOption label="Unavailable" value="restricted" disabled />
    </>
  );

  return (
    <CSpace wrap>
      <CSplitButton
        disabled
        buttonProps={{ disabled: false }}
        triggerButtonProps={{ disabled: false }}
        onClick={publish}
        onSelect={handleSelect}
        content={menuItems}
      >
        All disabled
      </CSplitButton>
      <CSplitButton
        buttonProps={{ disabled: true }}
        onClick={publish}
        onSelect={handleSelect}
        content={menuItems}
      >
        Main disabled
      </CSplitButton>
      <CSplitButton
        triggerButtonProps={{ disabled: true }}
        onClick={publish}
        onSelect={handleSelect}
        content={menuItems}
      >
        Menu disabled
      </CSplitButton>
    </CSpace>
  );
}
