export default function SplitButtonCustomIcon() {
  return (
    <CSplitButton icon={open => <span aria-hidden="true">{open ? "−" : "+"}</span>}
      triggerButtonProps={{ "aria-label": "附加操作" }}
      content={<CMenuOption value="copy">另存副本</CMenuOption>}>
      保存草稿
    </CSplitButton>
  );
}
