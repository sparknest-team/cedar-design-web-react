import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

const variants = ["default", "outline", "tonal", "text"] as const;

export default function SplitButtonVariants() {
  const publish = () => {
    Message.info("Published");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  return (
    <CSpace wrap>
      {variants.map((variant) => (
        <CSplitButton
          key={variant}
          variant={variant}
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
          {variant}
        </CSplitButton>
      ))}
    </CSpace>
  );
}
