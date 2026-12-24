import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonDemo() {
  const publish = () => {
    Message.info("发布成功");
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
          <CMenuOption label="保存草稿" value="draft" />
          <CMenuOption label="保存并发布" value="publish" />
          <CMenuOption label="暂无权限" value="restricted" disabled />
        </>
      }
    >
      发布
    </CSplitButton>
  );
}
