import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

const variants = ["default", "outline", "tonal", "text"] as const;

export default function SplitButtonVariants() {
  const publish = () => {
    Message.info("发布成功");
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
              <CMenuOption label="保存草稿" value="draft" />
              <CMenuOption label="保存并发布" value="publish" />
              <CMenuOption label="暂无权限" value="restricted" disabled />
            </>
          }
        >
          {variant}
        </CSplitButton>
      ))}
    </CSpace>
  );
}
