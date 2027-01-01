# Delivery progress

[API reference](./API.en-US.md)

In horizontal layouts, arrow keys, panel swipes, and overflow controls follow the reading direction. A tab list inside a portal uses the direction from ConfigProvider when its DOM ancestors have no explicit direction.

```tsx
export default function DeliveryTabs() {
  return <CTabs tabListAriaLabel="Delivery progress" activationMode="manual" lazyLoad>
    <CTabPane name="order" title="Order">Order confirmed</CTabPane>
    <CTabPane name="tracking" title="Tracking">Parcel dispatched</CTabPane>
  </CTabs>;
}
```

## Editable tabs and panel lifecycle

Add a tab, then press Delete on its label to request closing. Controls portaled outside the tab list retain their own events and focus. `lazyLoad` delays the first mount. `destroyOnHide` unmounts panel content on departure. [Open the bilingual examples](#components/tabs)

See the [complete example index](EXAMPLES.en-US.md).

`TabsItems` accepts `onTouchStart`, `onTouchEnd`, and `onTouchCancel`. Call `preventDefault()` from the start or end handler to cancel this panel switch. To guard tab switches with unsaved-draft confirmation or async permission checks, pass `beforeChange(name, previousName)` (sets `aria-busy` and ignores duplicate requests while pending, aborting the switch and skipping `onChange` when returning `false` or rejecting).
