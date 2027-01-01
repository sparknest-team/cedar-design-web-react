import { useState } from "react";
import type { MapValue } from "@cedar-design/ui-react";

type InteractionMode = "editable" | "readonly" | "disabled" | "read-pretty";
type TriggerEditMode = "direct" | "click" | "dblclick";

export default function EditModeDemo() {
  const [interactionMode, setInteractionMode] = useState<InteractionMode>("editable");
  const [editMode, setEditMode] = useState<TriggerEditMode>("direct");
  const [showEditButton, setShowEditButton] = useState(true);
  const [location, setLocation] = useState<MapValue | null>({
    longitude: 121.473701,
    latitude: 31.230416,
    name: "People's Square",
    address: "200 Renmin Avenue, Huangpu District, Shanghai",
    province: "Shanghai",
    city: "Shanghai",
  });

  const isDisabled = interactionMode === "disabled";
  const isReadonly = interactionMode === "readonly";
  const isReadPretty = interactionMode === "read-pretty";
  const isMapReadonly = interactionMode === "readonly" || interactionMode === "read-pretty";

  const modeHint =
    interactionMode === "disabled"
      ? "Disabled: both MapSelect and inline Map lock all interactions."
      : interactionMode === "readonly"
        ? "Readonly: inline Map remains pannable/zoomable for viewing, while location updates, locate, and address editing are blocked; MapSelect keeps display text without opening the dialog."
        : interactionMode === "read-pretty"
          ? "Read-pretty: MapSelect switches to pure read presentation while inline Map stays in readonly viewing mode."
          : editMode === "dblclick"
            ? "Editable (dblclick): renders as a borderless reference with a hover edit icon; double-click (or click the edit icon / press Enter / Space / F2) to open the picker dialog."
            : editMode === "click"
              ? "Editable (click): renders as a borderless reference with a hover edit icon; click (or click the edit icon / press Enter / Space / F2) to open the picker dialog."
              : "Editable (direct): renders as a standard bordered field trigger; click to open the picker dialog, while inline Map supports search, drag-to-pick, and address fine-tuning.";

  return (
    <CSpace direction="column" align="stretch">
      <CSpace wrap align="center">
        <span>Interaction state:</span>
        <CRadioGroup
          aria-label="Interaction state"
          variant="enclosed"
          size="sm"
          value={interactionMode}
          onChange={next => setInteractionMode(next as InteractionMode)}
          options={[
            { label: "Editable", value: "editable" },
            { label: "Readonly", value: "readonly" },
            { label: "Disabled", value: "disabled" },
            { label: "Read-pretty", value: "read-pretty" },
          ]}
        />
      </CSpace>

      <CSpace wrap align="center">
        <span>MapSelect editMode:</span>
        <CRadioGroup
          aria-label="MapSelect edit trigger mode"
          variant="enclosed"
          size="sm"
          disabled={interactionMode !== "editable"}
          value={editMode}
          onChange={next => setEditMode(next as TriggerEditMode)}
          options={[
            { label: "direct", value: "direct" },
            { label: "click", value: "click" },
            { label: "dblclick", value: "dblclick" },
          ]}
        />
        <CSpace align="center" size={8}>
          <span>Address edit button:</span>
          <CSwitch
            aria-label="Show address edit button"
            value={showEditButton}
            onChange={next => setShowEditButton(next === true)}
          />
        </CSpace>
      </CSpace>

      <p role="status">
        {modeHint} Current location:{" "}
        {location
          ? `${location.name ? `${location.name} · ` : ""}${location.address || "-"}`
          : "None"}
      </p>

      <CMapSelect
        value={location}
        onChange={setLocation}
        editMode={editMode}
        disabled={isDisabled}
        readOnly={isReadonly}
        readPretty={isReadPretty}
        showEditButton={showEditButton}
        showName
        clearable
        emptyValue={null}
        placeholder="Select location"
      />

      <CMap
        value={location}
        onChange={setLocation}
        disabled={isDisabled}
        readOnly={isMapReadonly}
        showEditButton={showEditButton}
        showName
        style={{ height: 300 }}
      />
    </CSpace>
  );
}
