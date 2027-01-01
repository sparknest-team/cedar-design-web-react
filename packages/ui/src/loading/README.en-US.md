# Loading state

```tsx
import { useState } from "react";
import type { LoadingProps } from "@cedar-design/ui-react/loading";

export default function ListPreview() {
  const [busy, setBusy] = useState(false);
  const [type, setType] = useState<NonNullable<LoadingProps["type"]>>("wave");
  return (
    <section>
      <CFormItem label="Animation">
        <CSelect aria-label="Animation" value={type} onChange={value => { if (value) setType(value as NonNullable<LoadingProps["type"]>); }}>
          <COption value="circle" label="Circle" />
          <COption value="wave" label="Wave" />
          <COption value="cube" label="Cube" />
          <COption value="rect" label="Bars" />
          <COption value="disappear" label="Dots" />
        </CSelect>
      </CFormItem>
      <CButton aria-pressed={busy} onClick={() => setBusy(!busy)}>Preview loading</CButton>
      <CLoading loading={busy} type={type} tip="Updating list">
        <ul><li>Reading list</li><li>Bookmarks</li></ul>
      </CLoading>
    </section>
  );
}
```

## Overlay on an existing element

```tsx
import { useState } from "react";
import { LoadingOverlay, type LoadingOptions, type LoadingElement } from "@cedar-design/ui-react/loading";
import "@cedar-design/ui-react/loading/style";

export default function ArticlePreview() {
  const [host, setHost] = useState<LoadingElement | null>(null);
  const [busy, setBusy] = useState(false);
  const overlay: LoadingOptions = { loading: busy, tip: "Refreshing preview" };
  return (
    <section>
      <CButton aria-pressed={busy} onClick={() => setBusy(!busy)}>Preview overlay</CButton>
      <article ref={setHost}>
        <h3>Article preview</h3>
        <p>Your draft stays visible while the preview refreshes.</p>
      </article>
      <LoadingOverlay host={host} {...overlay} />
    </section>
  );
}
```

## Default props

The package root and loading entry export `loadingProps`. The default animation is circle at size md. Use `Loading.setPropsDefaults({ type: "wave" })` to change the default animation. When wrapping content, `loading={false}` hides the indicator and tip while keeping the content visible.
