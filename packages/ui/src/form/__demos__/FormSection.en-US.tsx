import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { SectionVariant } from "@cedar-design/ui-react/section";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const sizeOptions = sizes.map(value => ({ value, label: value.toUpperCase() }));
const editModeOptions = [
  { value: "direct", label: "Direct" },
  { value: "click", label: "Click" },
  { value: "dblclick", label: "Double-click" },
];
const variantOptions = [
  { value: "heading-line", label: "Heading line" },
  { value: "plain", label: "Title only" },
  { value: "outline", label: "Outlined section" },
];

const eventOptions = [
  { value: "abnormal", label: "Multiple anomalies" },
  { value: "equipment", label: "Equipment failure" },
  { value: "network", label: "Network outage" },
  { value: "power", label: "Power outage" },
  { value: "sensor", label: "Sensor alert" },
];
const levelOptions = [
  { value: "1", label: "Level 1" },
  { value: "2", label: "Level 2" },
  { value: "3", label: "Level 3" },
  { value: "4", label: "Level 4" },
  { value: "5", label: "Level 5" },
];
const tagsOptions = [
  { value: "review", label: "Pending review" },
  { value: "urgent", label: "Urgent" },
  { value: "repeat", label: "Recurring" },
  { value: "external", label: "External support" },
  { value: "followup", label: "Follow-up needed" },
];
const remoteOptions = [
  { value: "review", label: "Review alert" },
  { value: "logs", label: "Inspect logs" },
  { value: "metrics", label: "Check metrics" },
  { value: "contact", label: "Contact operator" },
  { value: "dispatch", label: "Dispatch work order" },
];
const onsiteOptions = [
  { value: "review", label: "Verify onsite" },
  { value: "inspect", label: "Inspect equipment" },
  { value: "isolate", label: "Isolate fault" },
  { value: "replace", label: "Replace part" },
  { value: "retest", label: "Test recovery" },
];
const skillOptions = ["L1", "L2", "L3", "L4", "L5"].map(value => ({ value, label: value }));
const certificateOptions = [
  { value: "electric", label: "Low voltage" },
  { value: "entry", label: "Entry permit" },
  { value: "height", label: "Work at height" },
  { value: "high", label: "High voltage" },
  { value: "welding", label: "Welding permit" },
];

const toStringList = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

export default function FormSection() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [variant, setVariant] = useState<SectionVariant>("heading-line");
  const [itemDivider, setItemDivider] = useState(true);
  const [showDetails, setShowDetails] = useState(true);
  const [showMarker, setShowMarker] = useState(true);
  const [model, setModel] = useState({
    event: "",
    level: "3",
    tags: [] as string[],
    remote: ["review"],
    onsite: ["review"],
    safety: "",
    points: "1",
    skill: "L3",
    certificates: ["electric", "entry", "height", "high"],
  });

  return (
    <div>
      <CForm layout="vertical">
        <CFormItem label="Form size">
          <CRadioGroup
            aria-label="Form size"
            options={sizeOptions}
            value={size}
            onValueChange={next => {
              if (next === "xs" || next === "sm" || next === "md" || next === "lg" || next === "xl") setSize(next);
            }}
          />
        </CFormItem>
        <CFormItem label="Edit mode">
          <CRadioGroup
            aria-label="Edit mode"
            options={editModeOptions}
            value={editMode}
            onValueChange={next => {
              if (next === "direct" || next === "click" || next === "dblclick") setEditMode(next);
            }}
          />
        </CFormItem>
        <CFormItem label="Section style">
          <CRadioGroup
            aria-label="Section style"
            options={variantOptions}
            value={variant}
            onValueChange={next => {
              if (next === "heading-line" || next === "plain" || next === "outline") setVariant(next);
            }}
          />
        </CFormItem>
        <CFormItem label="Display options">
          <CSpace wrap>
            <CCheckbox checked={itemDivider} onValueChange={next => setItemDivider(next === true)}>
              Item dividers
            </CCheckbox>
            <CCheckbox checked={showDetails} onValueChange={next => setShowDetails(next === true)}>
              Show key points
            </CCheckbox>
            <CCheckbox checked={showMarker} onValueChange={next => setShowMarker(next === true)}>
              Title marker
            </CCheckbox>
          </CSpace>
        </CFormItem>
      </CForm>
      <p>Switching styles preserves your entries. An outlined section uses its border to mark the section boundary.</p>

      <CForm
        size={size}
        itemDivider={itemDivider}
        model={model}
        layout="horizontal"
        labelColFlex="7rem"
        editMode={editMode}
      >
        <CFormItem field="event" rules={[{ required: true, message: "Select an event type" }]} label="Event type" required>
          <CSelect
            clearable
            options={eventOptions}
            value={model.event}
            onValueChange={event => setModel(previous => ({ ...previous, event: typeof event === "string" ? event : "" }))}
          />
        </CFormItem>
        <CFormItem field="level" rules={[{ required: true, message: "Select an event level" }]} label="Event level" required>
          <CSelect
            options={levelOptions}
            value={model.level}
            onValueChange={level => setModel(previous => ({ ...previous, level: typeof level === "string" ? level : "" }))}
          />
        </CFormItem>
        <CFormItem field="tags" label="Tags">
          <CSelect
            multiple
            options={tagsOptions}
            value={model.tags}
            onValueChange={tags => setModel(previous => ({ ...previous, tags: toStringList(tags) }))}
          />
        </CFormItem>
        <CFormItem field="remote" label="Remote SOP">
          <CSelect
            multiple
            options={remoteOptions}
            value={model.remote}
            onValueChange={remote => setModel(previous => ({ ...previous, remote: toStringList(remote) }))}
          />
        </CFormItem>

        <CSection title="Onsite handling" variant={variant} showMarker={showMarker}>
          <CFormItem field="onsite" label="Onsite SOP">
            <CSelect
              multiple
              options={onsiteOptions}
              value={model.onsite}
              onValueChange={onsite => setModel(previous => ({ ...previous, onsite: toStringList(onsite) }))}
            />
          </CFormItem>
          <CFormItem field="safety" required rules={[{ required: true, message: "Enter the safety notice" }]} label="Safety notice">
            <CTextarea
              maxLength={200}
              showWordLimit
              value={model.safety}
              onValueChange={safety => setModel(previous => ({ ...previous, safety: safety ?? "" }))}
            />
          </CFormItem>
          {showDetails && (
            <CFormItem field="points" label="Key points">
              <CTextarea
                maxLength={200}
                showWordLimit
                value={model.points}
                onValueChange={points => setModel(previous => ({ ...previous, points: points ?? "" }))}
              />
            </CFormItem>
          )}
        </CSection>
        {variant !== "outline" && <CDivider />}

        <CFormItem field="skill" label="Skill level">
          <CSelect
            options={skillOptions}
            value={model.skill}
            onValueChange={skill => setModel(previous => ({ ...previous, skill: typeof skill === "string" ? skill : "" }))}
          />
        </CFormItem>
        <CFormItem field="certificates" label="Certificates">
          <CSelect
            multiple
            options={certificateOptions}
            value={model.certificates}
            onValueChange={certificates => setModel(previous => ({ ...previous, certificates: toStringList(certificates) }))}
          />
        </CFormItem>
        <CButton htmlType="submit" status="primary">Submit</CButton>
      </CForm>
    </div>
  );
}
