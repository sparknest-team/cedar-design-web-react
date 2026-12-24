import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonDemo() {
  const publish = () => {
    Message.info("Published");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  return (
    <CSplitButton
      placement="bottom-end"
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
  );
}
