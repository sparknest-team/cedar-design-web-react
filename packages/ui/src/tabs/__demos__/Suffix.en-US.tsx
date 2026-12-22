import { useState } from "react";

export default function Suffix() {
  const [bookmarked, setBookmarked] = useState(false);
  return (
    <CTabs>
      <CTabs.TabsNavs aria-label="Delivery progress"
        suffix={<CCheckbox size="sm" checked={bookmarked} onValueChange={value => setBookmarked(value === true)}>Bookmark shipment</CCheckbox>}>
        <CTabs.TabNav name="overview" title="Overview" />
        <CTabs.TabNav name="tracking" title="Tracking" />
      </CTabs.TabsNavs>
      <CTabs.TabsItems>
        <CTabs.TabItem name="overview">The order is confirmed.</CTabs.TabItem>
        <CTabs.TabItem name="tracking">The parcel has left the warehouse.</CTabs.TabItem>
      </CTabs.TabsItems>
    </CTabs>
  );
}
