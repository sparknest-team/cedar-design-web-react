import { useState } from "react";

const delivery = { longitude: 121.55, latitude: 31.22, address: "Pudong, Shanghai" };

export default function DeliveryAddress() {
  const [place, setPlace] = useState<Record<string, unknown>>(delivery);
  return <section>
    <CMapSelect aria-label="Delivery address" value={place} onValueChange={setPlace} showEditAddressButton clearable />
    <output>{String(place.address || "No address selected")}</output>
    <button type="button" onClick={() => setPlace(delivery)}>Restore delivery address</button>
  </section>;
}
