import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

const DRAFT_KEY = "cedar-react-practice-step-form-en";

interface ProjectFormState {
  name: string;
  owner: string;
  category: string;
  budget: number;
  period: string[];
  description: string;
}

const people = [
  { label: "Liam (Platform Architecture)", value: "Liam" },
  { label: "Noah (Experience Design)", value: "Noah" },
  { label: "Emma (Station Operations)", value: "Emma" },
];

const initialForm: ProjectFormState = {
  name: "",
  owner: "Liam",
  category: "Engineering R&D",
  budget: 36000,
  period: ["2026-12-22", "2027-01-15"],
  description: "",
};

function readSavedDraft(): ProjectFormState | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as ProjectFormState) : null;
  } catch {
    return null;
  }
}

export default function ProjectApplication({
  resultHref,
  detailHref,
}: {
  resultHref?: (id: string) => string;
  detailHref?: (id: string) => string;
} = {}) {
  const [step, setStep] = useState(0);
  const [simulateFail, setSimulateFail] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [createdKey, setCreatedKey] = useState("");
  const [form, setForm] = useState<ProjectFormState>(initialForm);
  const [savedDraft, setSavedDraft] = useState<ProjectFormState | null>(() => readSavedDraft());

  const summaryItems = useMemo(
    () => [
      { label: "Project Name", value: form.name || "-" },
      { label: "Project Owner", value: form.owner || "-" },
      { label: "Business Type", value: form.category },
      { label: "Budget", value: `${Number(form.budget).toLocaleString("en-US")} USD` },
      { label: "Execution Period", value: Array.isArray(form.period) && form.period.length ? form.period.join(" to ") : "-" },
    ],
    [form],
  );

  function saveDraft() {
    const snapshot: ProjectFormState = { ...form, period: [...(form.period || [])] };
    setSavedDraft(snapshot);
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore storage quota errors
    }
    Message.success("Draft saved locally for one-click recovery");
  }

  function restoreDraft() {
    const snapshot = savedDraft ?? readSavedDraft();
    if (!snapshot) return;
    setForm({ ...snapshot, period: [...(snapshot.period || [])] });
    Message.info("Restored last saved draft");
  }

  function nextStep() {
    if (step === 0 && (!form.name.trim() || !form.owner)) {
      Message.warning("Please fill in both project name and owner");
      return;
    }
    if (step === 1 && (Number(form.budget) < 0 || !form.period?.length)) {
      Message.warning("Please set a valid budget and execution period");
      return;
    }
    setSubmitError("");
    setStep((s) => s + 1);
  }

  function submitForm() {
    if (simulateFail) {
      setSubmitError("Gateway timeout: simulated failure. Turn off the checkbox to retry in place.");
      return;
    }
    setSavedDraft(null);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore storage errors
    }
    setSubmitError("");
    setCreatedKey("P-1008");
    setStep(3);
  }

  function resetAll() {
    setForm({ ...form, name: "", description: "" });
    setStep(0);
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Multi-Step Project Request"
        subtitle="Staged validation, draft recovery, and in-place retry on confirmation"
        showBack={false}
        extra={
          step < 3 ? (
            <CSpace>
              {savedDraft && (
                <CButton variant="outline" onClick={restoreDraft}>
                  Restore Draft
                </CButton>
              )}
              <CButton variant="outline" onClick={saveDraft}>
                Save Draft
              </CButton>
            </CSpace>
          ) : undefined
        }
      />

      <CCard>
        <CSteps modelValue={step + 1} status={step === 3 ? "finish" : "process"}>
          <CStep description="Name & ownership">Basic Info</CStep>
          <CStep description="Dates & funding">Schedule & Budget</CStep>
          <CStep description="Pre-submit check">Review & Submit</CStep>
          <CStep description="Receipt">Completed</CStep>
        </CSteps>
      </CCard>

      {step === 0 && (
        <CCard
          title="Step 1: Basic Information"
          footer={
            <CButton status="primary" variant="default" onClick={nextStep}>
              Next: Schedule & Budget
            </CButton>
          }
        >
          <CForm layout="vertical">
            <CFormItem label="Project Name" required>
              <CInput
                aria-label="Project Name"
                value={form.name}
                placeholder="e.g., East Swap Hub Winter Inspection Program"
                clearable
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </CFormItem>
            <CGrid cols={{ xs: 1, md: 2 }} colGap={16}>
              <CGridItem>
                <CFormItem label="Project Owner" required>
                  <CPeopleSelect
                    aria-label="Project Owner"
                    value={form.owner}
                    options={people}
                    placeholder="Select owner"
                    onValueChange={(val) => setForm({ ...form, owner: String(val ?? "") })}
                  />
                </CFormItem>
              </CGridItem>
              <CGridItem>
                <CFormItem label="Business Type">
                  <CSelect
                    aria-label="Business Type"
                    value={form.category}
                    options={[
                      { label: "Engineering R&D", value: "Engineering R&D" },
                      { label: "Field Operations", value: "Field Operations" },
                      { label: "Experience Design", value: "Experience Design" },
                    ]}
                    onValueChange={(val) => setForm({ ...form, category: String(val ?? "Engineering R&D") })}
                  />
                </CFormItem>
              </CGridItem>
            </CGrid>
            <CFormItem label="Project Description">
              <CTextarea
                aria-label="Project Description"
                value={form.description}
                placeholder="Summarize delivery goals and acceptance criteria"
                onValueChange={(val) => setForm({ ...form, description: val ?? "" })}
              />
            </CFormItem>
          </CForm>
        </CCard>
      )}

      {step === 1 && (
        <CCard
          title="Step 2: Schedule & Budget"
          footer={
            <CSpace>
              <CButton variant="outline" onClick={() => setStep(0)}>
                Previous
              </CButton>
              <CButton status="primary" variant="default" onClick={nextStep}>
                Next: Review & Submit
              </CButton>
            </CSpace>
          }
        >
          <CForm layout="vertical">
            <CGrid cols={{ xs: 1, md: 2 }} colGap={16}>
              <CGridItem>
                <CFormItem label="Budget (USD)" required>
                  <CInputNumber
                    aria-label="Budget (USD)"
                    value={form.budget}
                    min={0}
                    step={2000}
                    onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
                  />
                </CFormItem>
              </CGridItem>
              <CGridItem>
                <CFormItem label="Start & End Dates" required>
                  <CDateRange
                    aria-label="Start & End Dates"
                    value={form.period}
                    format="YYYY-MM-DD"
                    valueFormat="YYYY-MM-DD"
                    onValueChange={(val) =>
                      setForm({
                        ...form,
                        period: Array.isArray(val) ? val.map((item) => String(item ?? "")).filter(Boolean) : [],
                      })
                    }
                  />
                </CFormItem>
              </CGridItem>
            </CGrid>
          </CForm>
        </CCard>
      )}

      {step === 2 && (
        <CCard
          title="Step 3: Review Summary"
          footer={
            <CSpace>
              <CButton variant="outline" onClick={() => setStep(1)}>
                Back to Edit
              </CButton>
              <CButton status="primary" variant="default" onClick={submitForm}>
                Confirm & Submit
              </CButton>
            </CSpace>
          }
        >
          <CSpace direction="column" block size="md">
            {submitError && <CAlert status="danger" title={submitError} />}
            <CDescriptions data={summaryItems} column={{ xs: 1, md: 2 }} />
            <CCheckbox checked={simulateFail} onValueChange={(v) => setSimulateFail(Boolean(v))}>
              Simulate upstream timeout (verify in-place retry)
            </CCheckbox>
          </CSpace>
        </CCard>
      )}

      {step === 3 && (
        <CCard>
          <CResult
            status="success"
            title="Project Request Submitted"
            subtitle={`Order ${createdKey} generated and saved draft cleared`}
            extra={
              <CSpace>
                <CButton variant="outline" onClick={resetAll}>
                  Create Another
                </CButton>
                {detailHref && (
                  <CLink data-docs-link href={detailHref(createdKey)} status="primary">
                    View Detail Page
                  </CLink>
                )}
                {resultHref && (
                  <CLink data-docs-link href={resultHref(createdKey)} status="primary">
                    View Receipt Page
                  </CLink>
                )}
                {!detailHref && !resultHref && (
                  <CButton
                    status="primary"
                    variant="default"
                    onClick={() => Message.info(`Opening order ${createdKey}`)}
                  >
                    View Detail Page
                  </CButton>
                )}
              </CSpace>
            }
          />
        </CCard>
      )}
    </CSpace>
  );
}
