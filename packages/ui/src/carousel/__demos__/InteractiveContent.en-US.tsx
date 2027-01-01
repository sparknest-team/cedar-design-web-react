import { useState } from "react";

export default function InteractiveContent() {
  const [current, setCurrent] = useState(0);
  const [changes, setChanges] = useState(0);

  return (
    <>
      <p>Drag the background; inputs retain normal editing.</p>
      <p role="status">Current: {current} · Changes: {changes}</p>
      <CCarousel
        value={current}
        className="carousel-interactive-demo"
        height="180px"
        draggable
        touchable
        keyboard
        onChange={(next) => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
      >
        {[1, 2, 3].map(item => (
          <CCarousel.Item key={item}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dcfce7", color: "#14532d" }}>
              <label>
                Slide {item}{" "}
                <CInput
                  aria-label={`Slide${item}`}
                  placeholder="Type here"
                  style={{ maxWidth: 150 }}
                />
              </label>
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </>
  );
}
