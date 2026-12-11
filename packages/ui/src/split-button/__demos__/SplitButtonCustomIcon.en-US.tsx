export default function SplitButtonCustomIcon() {
  return (
    <CSplitButton icon={open => <span aria-hidden="true">{open ? "−" : "+"}</span>}
      triggerButtonProps={{ "aria-label": "Additional actions" }}
      content={<CMenuOption value="copy">Save a copy</CMenuOption>}>
      Save draft
    </CSplitButton>
  );
}
