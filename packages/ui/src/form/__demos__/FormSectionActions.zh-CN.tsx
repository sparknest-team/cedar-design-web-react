import { useState } from "react";

export default function FormSectionActions() {
  const [model, setModel] = useState({ sop: "", safety: "", points: "", skill: "L3" });
  const [feedback, setFeedback] = useState<"applied" | "cleared" | "">("");

  function applyTemplate() {
    setModel(previous => ({
      ...previous,
      sop: "现场核验标准 SOP",
      safety: "请先阅读现场安全说明，确认作业条件。",
      points: "按现场处置清单逐项核验，并记录处理结果。",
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
          title="现场处置"
          description="引用模板填充本分区；清空后，分区外的技能等级保持不变。"
          showMarker
          extra={
            <CSpace size="sm" wrap>
              <CButton variant="text" size="sm" onClick={applyTemplate}>引用模板</CButton>
              <CButton variant="text" size="sm" onClick={clearSection}>清空</CButton>
            </CSpace>
          }
        >
          <CFormItem field="sop" label="现场处置SOP">
            <CInput value={model.sop} onValueChange={sop => setModel(previous => ({ ...previous, sop: sop ?? "" }))} />
          </CFormItem>
          <CFormItem field="safety" label="安全须知">
            <CTextarea
              maxLength={200}
              showWordLimit
              value={model.safety}
              onValueChange={safety => setModel(previous => ({ ...previous, safety: safety ?? "" }))}
            />
          </CFormItem>
          <CFormItem field="points" label="处置要点">
            <CTextarea
              maxLength={200}
              showWordLimit
              value={model.points}
              onValueChange={points => setModel(previous => ({ ...previous, points: points ?? "" }))}
            />
          </CFormItem>
        </CSection>
        <CDivider />
        <CFormItem editMode="click" field="skill" label="技能等级">
          <CInput value={model.skill} onValueChange={skill => setModel(previous => ({ ...previous, skill: skill ?? "" }))} />
        </CFormItem>
      </CForm>
      {feedback && (
        <p role="status">
          {feedback === "applied" ? "已引用现场处置模板。" : "已清空现场处置，技能等级保持不变。"}
        </p>
      )}
    </div>
  );
}
