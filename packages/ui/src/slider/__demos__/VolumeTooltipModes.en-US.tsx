import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function VolumeTooltipModes() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 20 }}>
        <div>
          <p>Show on focus or drag</p>
          <CSlider ariaLabel="Playback volume" defaultValue={35}
            formatTooltip={volume => volume + "%"} />
        </div>
        <div>
          <p>Always visible</p>
          <CSlider ariaLabel="Preview volume" defaultValue={60} showTooltip="always"
            formatTooltip={volume => volume + "%"} />
        </div>
        <div>
          <p>Show value inside the thumb</p>
          <CSlider ariaLabel="Recording volume" defaultValue={25} showTooltip={false}
            activeColor="#006f73" thumbSize={30}
            renderButton={({ currentValue }) => (
              <span style={{ display: "grid", placeItems: "center", width: 30, height: 30,
                borderRadius: "50%", border: "1px solid currentColor", background: "Canvas" }}>
                {currentValue}
              </span>
            )} />
        </div>
      </div>
    </CConfigProvider>
  );
}
