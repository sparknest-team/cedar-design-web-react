# 文字提示

使用 `<ConfigProvider prefixCls="shipping">` 时，可通过 `.shipping-tooltip` 添加自定义样式。弹层挂载到容器外时，仍使用 `.shipping-trigger__popup`。

将鼠标移入按钮或用 Tab 键聚焦按钮可查看提示。按 Escape 关闭。

使用 `useTooltip({ ellipsis: true })` 时，纯文本在水平或垂直方向溢出后才显示提示。将 `referenceProps` 放在目标元素上，并在同一个组件中渲染 `tooltip`。要显示自定义提示，可传入字符串或 `{ content, placement }`。

```tsx
import { useTooltip } from "@cedar-design/ui-react/tooltip";

export default function DraftHint() {
  const filename = useTooltip({ ellipsis: true });
  return (
    <>
      <CTooltip content="草稿仅对你可见。" status="info">
        <button type="button">保存草稿</button>
      </CTooltip>
      <button type="button" {...filename.referenceProps} style={{ maxWidth: "10em" }}>
        季度报告草稿的完整文件名.pdf
      </button>
      {filename.tooltip}
    </>
  );
}
```

可从包根入口或组件子路径导入 `tooltipProps`。使用 `Tooltip.setPropsDefaults` 设置默认值，实例的显式属性优先。
