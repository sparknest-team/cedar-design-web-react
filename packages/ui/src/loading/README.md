# 加载状态

```tsx
import { useState } from "react";
import { type LoadingType } from "@cedar-design/ui-react/loading";

export default function ListPreview() {
  const [busy, setBusy] = useState(false);
  const [type, setType] = useState<LoadingType>("wave");
  return (
    <section>
      <label>动画类型 <select value={type} onChange={event => setType(event.target.value as LoadingType)}>
        <option value="circle">圆环</option>
        <option value="wave">波浪</option>
        <option value="cube">方块</option>
        <option value="rect">条形</option>
        <option value="disappear">圆点</option>
      </select></label>
      <button type="button" aria-pressed={busy} onClick={() => setBusy(!busy)}>预览加载状态</button>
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
import { LoadingOverlay, type LoadingOptions, type ElementLoading } from "@cedar-design/ui-react/loading";
import "@cedar-design/ui-react/loading/style";

export default function ArticlePreview() {
  const [host, setHost] = useState<ElementLoading | null>(null);
  const [busy, setBusy] = useState(false);
  const overlay: LoadingOptions = { loading: busy, tip: "正在刷新预览" };
  return (
    <section>
      <button type="button" aria-pressed={busy} onClick={() => setBusy(!busy)}>预览遮罩</button>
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
