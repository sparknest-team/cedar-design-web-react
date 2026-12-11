# Tooltip

With `<ConfigProvider prefixCls="shipping">`, use `.shipping-tooltip` for custom styles. The popup also uses `.shipping-trigger__popup` when rendered outside the provider’s DOM subtree.

Hover over the button or focus it with Tab to read the hint. Press Escape to dismiss it.

With `useTooltip({ ellipsis: true })`, plain text gets a hint when it overflows horizontally or vertically. Spread `referenceProps` onto the target element and render `tooltip` in the same component. Pass a string or `{ content, placement }` for a custom hint.

```tsx
import { useTooltip } from "@cedar-design/ui-react/tooltip";

export default function DraftHint() {
  const filename = useTooltip({ ellipsis: true });
  return (
    <>
      <CTooltip content="Only you can see this draft." status="info">
        <button type="button">Save draft</button>
      </CTooltip>
      <button type="button" {...filename.referenceProps} style={{ maxWidth: "10em" }}>
        Quarterly report draft with full filename.pdf
      </button>
      {filename.tooltip}
    </>
  );
}
```

Import `tooltipProps` from the package root or the component subpath. Use `Tooltip.setPropsDefaults` to configure defaults. Explicit instance props take precedence.
