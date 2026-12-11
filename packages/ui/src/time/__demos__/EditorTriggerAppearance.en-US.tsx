import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function EditorTriggerAppearance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [loading, setLoading] = useState(false);

  return <div style={{ display: "grid", gap: 12 }}>
    <label>
      Field size
      <select value={size} onChange={event => {
        const next = sizes.find(option => option === event.currentTarget.value);
        if (next) setSize(next);
      }}>
        {sizes.map(option => <option key={option} value={option}>{option.toUpperCase()}</option>)}
      </select>
    </label>
    <label>
      <input type="checkbox" checked={loading} onChange={event => setLoading(event.currentTarget.checked)} />
      Show loading feedback
    </label>
    <CForm size={size}>
      <CForm.Item label="Booking date">
        <CDate editMode="click" defaultValue={"2026-12-05"} loading={loading} />
      </CForm.Item>
      <CForm.Item label="Booking dates">
        <CDateRange editMode="click" defaultValue={["2026-12-05", "2026-12-06"]} loading={loading} />
      </CForm.Item>
      <CForm.Item label="Pickup time">
        <CTime editMode="click" defaultValue={"09:00"} loading={loading} format="HH:mm" />
      </CForm.Item>
      <CForm.Item label="Pickup hours">
        <CTimeRange editMode="click" defaultValue={["09:00", "18:00"]} loading={loading} format="HH:mm" />
      </CForm.Item>
    </CForm>
  </div>;
}
