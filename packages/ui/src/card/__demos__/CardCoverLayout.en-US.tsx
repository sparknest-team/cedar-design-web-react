import { useState } from "react";
import type { CardDirection } from "@cedar-design/ui-react/card";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const profile = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#dcebf5"/><g fill="#395979"><circle cx="24" cy="17" r="8"/><ellipse cx="24" cy="44" rx="16" ry="15"/></g></svg>'
);

export default function CardCoverLayout() {
  const [direction, setDirection] = useState<CardDirection>("column");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Cover arrangement"
          value={direction}
          options={[
            { label: "Column", value: "column" },
            { label: "Row", value: "row" },
            { label: "Reversed row", value: "row-reverse" },
          ]}
          onValueChange={next => {
            if (next === "column" || next === "row" || next === "row-reverse") setDirection(next);
          }}
        />
        <CCard direction={direction} title="Photographer profile" imageSrc={profile}
          imageWidth={direction === "column" ? "100%" : 96} imageHeight={112} imageFit="cover"
          imageAlt="Profile illustration" style={{ marginBlockStart: 8 }}>
          The image and body follow the selected direction.
        </CCard>
        <CCard title="Custom cover" cover={<div style={{ height: 36, background: "linear-gradient(105deg, #172f58, #629cb6)" }} />}
          style={{ marginBlockStart: 8 }} />
      </section>
    </CConfigProvider>
  );
}
