import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonCustomIcon() {
  const publish = () => {
    Message.info("Published");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  return (
    <CSplitButton
      onClick={publish}
      onSelect={handleSelect}
      icon={(open) => (
        <CIconMenuDown
          style={{
            transform: open ? "rotate(180deg)" : undefined,
            transition: "transform 0.2s",
          }}
        />
      )}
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
