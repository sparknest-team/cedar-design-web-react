# 加载状态

```tsx
import { useState } from "react";
import type { LoadingProps } from "@cedar-design/ui-react/loading";

export default function ListPreview() {
  const [busy, setBusy] = useState(false);
  const [type, setType] = useState<NonNullable<LoadingProps["type"]>>("wave");
  return (
    <section>
      <CFormItem label="动画类型">
        <CSelect aria-label="动画类型" value={type} onChange={value => { if (value) setType(value as NonNullable<LoadingProps["type"]>); }}>
          <COption value="circle" label="圆环" />
          <COption value="wave" label="波浪" />
          <COption value="cube" label="方块" />
          <COption value="rect" label="条形" />
          <COption value="disappear" label="圆点" />
        </CSelect>
      </CFormItem>
      <CButton aria-pressed={busy} onClick={() => setBusy(!busy)}>预览加载状态</CButton>
      <CLoading loading={busy} type={type} tip="正在更新清单">
        <ul><li>阅读清单</li><li>书签</li></ul>
      </CLoading>
    </section>
  );
}
```

## 为现有元素添加遮罩

```tsx
import { useState } from "react";
import { LoadingOverlay, type LoadingOptions, type LoadingElement } from "@cedar-design/ui-react/loading";
import "@cedar-design/ui-react/loading/style";

export default function ArticlePreview() {
  const [host, setHost] = useState<LoadingElement | null>(null);
  const [busy, setBusy] = useState(false);
  const overlay: LoadingOptions = { loading: busy, tip: "正在刷新预览" };
  return (
    <section>
      <CButton aria-pressed={busy} onClick={() => setBusy(!busy)}>预览遮罩</CButton>
      <article ref={setHost}>
        <h3>文章预览</h3>
        <p>刷新预览时，仍可看到当前草稿。</p>
      </article>
      <LoadingOverlay host={host} {...overlay} />
    </section>
  );
}
```

## 默认属性

包根和 loading 子路径均导出 `loadingProps`。动画默认为 circle，尺寸为 md。使用 `Loading.setPropsDefaults({ type: "wave" })` 可更改默认动画。包裹内容时，`loading={false}` 会隐藏加载提示并保留内容。
