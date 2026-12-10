# Popover

With `<ConfigProvider prefixCls="shipping">`, use `.shipping-popover` for custom styles. The popup also uses `.shipping-trigger__popup` when rendered outside the provider’s DOM subtree.

```tsx
export default function Reviewers() {
  return (
    <section>
      <CAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <CAvatar>Ada</CAvatar><CAvatar>Kai</CAvatar><CAvatar>Jo</CAvatar>
      </CAvatarGroup>
      <CPopover title="Review status" content="Waiting for feedback.">
        <button type="button">View status</button>
      </CPopover>
    </section>
  );
}
```

In controlled mode, clicking the trigger requests a change through `onOpenChange`. When the parent updates `open`, opening fires `onOpen` followed by `onOpened`, and closing fires `onClose` followed by `onClosed`. Set `duration={{ enter: 120, leave: 80 }}` to specify each duration in milliseconds. Reversing a transition cancels its completion callback. The panel retains its content and input values by default. Set `unmountOnClose` to remove it after the leave transition.

Import `popoverProps` from the package root or the component subpath. Use `Popover.setPropsDefaults` to configure defaults. Explicit instance props take precedence.
