# Layout and feedback

```tsx
import { useState } from 'react';

export default function Example() {
  const [custom, setCustom] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <section>
      <label>
        <input type="checkbox" checked={custom} onChange={event => setCustom(event.target.checked)} />
        Use inbox styles
      </label>
      <CConfigProvider prefixCls={custom ? "inbox" : undefined}>
        <style>{`
          .inbox-space, .inbox-space__group, .inbox-badge__wrapper { display: flex; align-items: center; gap: .5em; }
          .inbox-badge__content { padding: .125em .5em; border-radius: 1em; background: #234d63; color: white; }
          .inbox-divider { margin-block: .75em; border-block-end: 1px solid currentColor; }
          .inbox-skeleton__row, .inbox-skeleton__title { height: 1em; margin-block: .5em; background: #cadce5; }
        `}</style>
        <CSpace size="sm" split="·">
          <CBadge content={12}>Messages</CBadge>
          <button type="button" onClick={() => setLoading(value => !value)}>
            {loading ? 'Show content' : 'Show placeholder'}
          </button>
        </CSpace>
        <CDivider description="Messages" />
        <CSkeleton loading={loading} rows={2} title>
          <p>You have 12 messages.</p>
        </CSkeleton>
      </CConfigProvider>
    </section>
  );
}
```
