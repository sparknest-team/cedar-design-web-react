import { useState } from "react";
import type { MapValue } from "@cedar-design/ui-react";

export default function FormStatesDemo() {
  const [variant, setVariant] = useState<"outline" | "filled" | "standard">("outline");
  const [place, setPlace] = useState<MapValue | null>({
    longitude: 121.4737,
    latitude: 31.2304,
    name: "上海研发中心",
    address: "上海市黄浦区人民大道200号",
  });

  return (
    <CSpace direction="column">
      <CRadioGroup
        aria-label="外观变体"
        value={variant}
        onChange={next => setVariant(next as "outline" | "filled" | "standard")}
        options={[
          { label: "outline", value: "outline" },
          { label: "filled", value: "filled" },
          { label: "standard", value: "standard" },
        ]}
      />
      <CMapSelect
        value={place}
        onChange={setPlace}
        variant={variant}
        showName
        clearable
        emptyValue={null}
      />
      <CMapSelect value={place} variant={variant} readOnly />
      <CMapSelect value={place} variant={variant} disabled />
      <CMapSelect
        value={place}
        readPretty
        showName
        renderRead={({ text, coordinates }) => (
          <span>
            {text}
            {coordinates ? ` [${coordinates[0]}, ${coordinates[1]}]` : ""}
          </span>
        )}
      />
    </CSpace>
  );
}
