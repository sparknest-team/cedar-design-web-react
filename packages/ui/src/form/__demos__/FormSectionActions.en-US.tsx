import { useState } from "react";

export default function FormSectionActions() {
  const [model, setModel] = useState({ sop: "", safety: "", points: "", skill: "L3" });
  const [feedback, setFeedback] = useState<"applied" | "cleared" | "">("");

  function applyTemplate() {
    setModel(previous => ({
      ...previous,
      sop: "Standard onsite review SOP",
      safety: "Read the onsite safety notice and confirm working conditions.",
      points: "Review the onsite checklist and record the outcome.",
    }));
    setFeedback("applied");
  }

  function clearSection() {
    setModel(previous => ({ ...previous, sop: "", safety: "", points: "" }));
    setFeedback("cleared");
  }

  return (
    <div>
      <CForm itemDivider model={model} layout="horizontal" labelColFlex="7rem" editMode="direct">
        <CSection
          title="Onsite handling"
          description="Use a template to fill this section. Clearing it preserves the skill level outside the section."
          showMarker
          extra={
            <CSpace size="sm" wrap>
              <CButton variant="text" size="sm" onClick={applyTemplate}>Use template</CButton>
              <CButton variant="text" size="sm" onClick={clearSection}>Clear</CButton>
            </CSpace>
          }
        >
          <CFormItem field="sop" label="Onsite SOP">
            <CInput value={model.sop} onValueChange={sop => setModel(previous => ({ ...previous, sop: sop ?? "" }))} />
          </CFormItem>
          <CFormItem field="safety" label="Safety notice">
            <CTextarea
              maxLength={200}
              showWordLimit
              value={model.safety}
              onValueChange={safety => setModel(previous => ({ ...previous, safety: safety ?? "" }))}
            />
          </CFormItem>
          <CFormItem field="points" label="Key points">
            <CTextarea
              maxLength={200}
              showWordLimit
              value={model.points}
              onValueChange={points => setModel(previous => ({ ...previous, points: points ?? "" }))}
            />
          </CFormItem>
        </CSection>
        <CDivider />
        <CFormItem editMode="click" field="skill" label="Skill level">
          <CInput value={model.skill} onValueChange={skill => setModel(previous => ({ ...previous, skill: skill ?? "" }))} />
        </CFormItem>
      </CForm>
      {feedback && (
        <p role="status">
          {feedback === "applied" ? "Onsite handling template applied." : "Onsite fields cleared. The skill level is unchanged."}
        </p>
      )}
    </div>
  );
}
