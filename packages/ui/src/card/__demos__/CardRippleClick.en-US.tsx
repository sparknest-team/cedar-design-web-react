import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardRippleClick() {
  const [views, setViews] = useState(0);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CCard ripple hoverable role="button" tabIndex={0} aria-label="Record a view"
          title="View shipment status"
          onClick={() => setViews(total => total + 1)}
          onKeyDown={event => {
            if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              event.currentTarget.click();
            }
          }}>
          Click the card or activate it with the keyboard.
        </CCard>
        <output aria-live="polite">Views {views}</output>
      </div>
    </CConfigProvider>
  );
}
