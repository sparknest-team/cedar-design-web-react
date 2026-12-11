import { useState } from "react";

export default function ListSize() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <div>
      <label>
        行尺寸{" "}
        <select value={size} onChange={event => setSize(event.target.value as typeof size)}>
          <option value="sm">小</option>
          <option value="md">中</option>
          <option value="lg">大</option>
        </select>
      </label>
      <CList size={size}>
        <CListItem>前台</CListItem>
        <CListItem>南门</CListItem>
      </CList>
    </div>
  );
}
