# 气泡卡片

使用 `<ConfigProvider prefixCls="shipping">` 时，可通过 `.shipping-popover` 添加自定义样式。弹层挂载到容器外时，仍使用 `.shipping-trigger__popup`。

```tsx
export default function Reviewers() {
  return (
    <section>
      <CAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "其他审核人" }}>
        <CAvatar>小林</CAvatar><CAvatar>小周</CAvatar><CAvatar>小吴</CAvatar>
      </CAvatarGroup>
      <CPopover title="审核状态" content="正在等待反馈。">
        <button type="button">查看状态</button>
      </CPopover>
    </section>
  );
}
```

受控模式下，点击触发元素时通过 `onOpenChange` 请求更新。父组件更新 `open` 后，打开依次触发 `onOpen` 和 `onOpened`，关闭依次触发 `onClose` 和 `onClosed`。传入 `duration={{ enter: 120, leave: 80 }}` 可以分别设置进出场毫秒数。过渡中途反向时，只触发最终完成的过渡回调。默认关闭后保留内容和输入值，设置 `unmountOnClose` 可在离场结束后卸载。

可从包根入口或组件子路径导入 `popoverProps`。使用 `Popover.setPropsDefaults` 设置默认值，实例的显式属性优先。
