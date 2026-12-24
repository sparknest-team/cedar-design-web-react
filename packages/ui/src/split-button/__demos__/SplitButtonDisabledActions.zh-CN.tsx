import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonDisabledActions() {
  const publish = () => {
    Message.info("发布成功");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };
  const menuItems = (
    <>
      <CMenuOption label="保存草稿" value="draft" />
      <CMenuOption label="保存并发布" value="publish" />
      <CMenuOption label="暂无权限" value="restricted" disabled />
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
        整体禁用
      </CSplitButton>
      <CSplitButton
        buttonProps={{ disabled: true }}
        onClick={publish}
        onSelect={handleSelect}
        content={menuItems}
      >
        仅禁用主按钮
      </CSplitButton>
      <CSplitButton
        triggerButtonProps={{ disabled: true }}
        onClick={publish}
        onSelect={handleSelect}
        content={menuItems}
      >
        仅禁用菜单按钮
      </CSplitButton>
    </CSpace>
  );
}
