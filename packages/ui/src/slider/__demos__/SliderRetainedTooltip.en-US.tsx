import { Activity, useState } from "react";

export default function SliderRetainedTooltip() {
  const [hidden, setHidden] = useState(false);
  const [volume, setVolume] = useState(30);
  return (
    <section>
      <CButton onClick={() => setHidden(flag => !flag)}>
        {hidden ? "Restore volume control" : "Hide volume control"}
      </CButton>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <CSlider aria-label="Volume thumb" value={volume} onValueChange={next => {
          if (typeof next === "number") setVolume(next);
        }} formatTooltip={value => value + "%"} />
      </Activity>
      <p>Current volume <output>{volume}%</output></p>
    </section>
  );
}
