import { useState } from "react";

export default function ListSize() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <div>
      <label>
        Row size{" "}
        <select value={size} onChange={event => setSize(event.target.value as typeof size)}>
          <option value="sm">Small</option>
          <option value="md">Medium</option>
          <option value="lg">Large</option>
        </select>
      </label>
      <CList size={size}>
        <CListItem>Reception</CListItem>
        <CListItem>South gate</CListItem>
      </CList>
    </div>
  );
}
