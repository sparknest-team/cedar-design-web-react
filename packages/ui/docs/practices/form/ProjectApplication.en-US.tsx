import { useState } from "react";
import { Message } from "@cedar-design/ui-react";

const DRAFT_KEY = "cedar-react-practice-step-form-en";

interface FormDraft {
  name: string;
  owner: string;
  region: string;
  budget: number;
  tier: string;
  remark: string;
}

const defaultForm: FormDraft = {
  name: "Hongqiao Hub Phase-2 Liquid-Cooled Expansion",
  owner: "Liam",
  region: "East Grid",
  budget: 180,
  tier: "P0 Critical Supply",
  remark: "Deploy six 600kW liquid-cooled dispensers linked to site battery peak-shaving.",
};

export default function ProjectApplication({ resultHref }: { resultHref?: (id: string) => string } = {}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormDraft>(defaultForm);
  const [simulateFail, setSimulateFail] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedId, setSubmittedId] = useState("");

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, form }));
      Message.success("Draft saved locally");
    } catch {
      Message.warning("Local storage is unavailable in this environment");
    }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) {
        Message.info("No saved draft found");
        return;
      }
      const parsed = JSON.parse(raw) as { step?: number; form?: FormDraft };
      if (parsed.form) setForm(parsed.form);
      if (parsed.step) setStep(parsed.step);
      Message.success("Saved draft restored");
    } catch {
      Message.warning("Unable to read saved draft");
    }
  }

  function handleNext() {
    if (step === 1 && (!form.name.trim() || !form.owner.trim())) {
      setErrorMsg("Please fill in both Project Title and Lead Owner before continuing");
      return;
    }
    setErrorMsg("");
    setStep((s) => Math.min(3, s + 1));
  }

  function handleSubmit() {
    if (simulateFail) {
      setErrorMsg("Approval gateway timed out (simulated). Your inputs remain intact; disable failure simulation and retry.");
      return;
    }
    setErrorMsg("");
    setSubmittedId("APPLY-2026-309");
  }

  if (submittedId) {
    return (
      <CCard>
        <CResult
          status="success"
          title="Expansion Proposal Submitted"
          subtitle={`Reference ID: ${submittedId} · Regional review expected within 2 hours`}
          extra={
            <CSpace>
              <CButton
                variant="outline"
                onClick={() => {
                  setSubmittedId("");
                  setStep(1);
                }}
              >
                Create Another Proposal
              </CButton>
              {resultHref && (
                <CLink data-docs-link href={resultHref(submittedId)} status="primary">
                  View Receipt Page
                </CLink>
              )}
            </CSpace>
          }
        />
      </CCard>
    );
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Station Expansion Proposal"
        subtitle="3-step guided input with local draft recovery and non-destructive retry"
        extra={
          <CSpace>
            <CButton variant="outline" onClick={restoreDraft}>
              Restore Draft
            </CButton>
            <CButton variant="outline" onClick={saveDraft}>
              Save Draft
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CSteps modelValue={step} status={errorMsg ? "error" : "process"}>
          <CSteps.Step title="Base Info" description="Site & lead owner" />
          <CSteps.Step title="Budget & Tier" description="CapEx & priority" />
          <CSteps.Step title="Review & Submit" description="Verify & commit" />
        </CSteps>
      </CCard>

      {errorMsg && <CAlert status="danger" title={errorMsg} />}

      <CCard
        footer={
          <CSpace>
            {step > 1 && (
              <CButton variant="outline" onClick={() => { setErrorMsg(""); setStep((s) => s - 1); }}>
                Previous
              </CButton>
            )}
            {step < 3 ? (
              <CButton status="primary" variant="default" onClick={handleNext}>
                Next Step
              </CButton>
            ) : (
              <CButton status="primary" variant="default" onClick={handleSubmit}>
                Submit Proposal
              </CButton>
            )}
          </CSpace>
        }
      >
        {step === 1 && (
          <CForm layout="vertical">
            <CFormItem label="Project Title" required>
              <CInput
                aria-label="Project Title"
                value={form.name}
                placeholder="Enter expansion project title"
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="Lead Owner" required>
              <CInput
                aria-label="Lead Owner"
                value={form.owner}
                placeholder="Enter owner name"
                onValueChange={(val) => setForm({ ...form, owner: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="Grid Region">
              <CRadioGroup
                aria-label="Grid Region"
                variant="enclosed"
                value={form.region}
                options={["East Grid", "South Grid", "North Grid"]}
                onValueChange={(val) => setForm({ ...form, region: String(val) })}
              />
            </CFormItem>
          </CForm>
        )}

        {step === 2 && (
          <CForm layout="vertical">
            <CFormItem label="Estimated Budget ($k)" required>
              <CInputNumber
                aria-label="Estimated Budget"
                value={form.budget}
                min={10}
                max={5000}
                onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
              />
            </CFormItem>
            <CFormItem label="Supply Priority">
              <CRadioGroup
                aria-label="Supply Priority"
                variant="enclosed"
                value={form.tier}
                options={["P0 Critical Supply", "P1 Standard Expansion", "P2 Planned Reserve"]}
                onValueChange={(val) => setForm({ ...form, tier: String(val) })}
              />
            </CFormItem>
            <CFormItem label="Technical Rollout Plan">
              <CTextarea
                aria-label="Technical Rollout Plan"
                value={form.remark}
                onValueChange={(val) => setForm({ ...form, remark: val ?? "" })}
              />
            </CFormItem>
          </CForm>
        )}

        {step === 3 && (
          <CSpace direction="column" block size="md">
            <CDescriptions
              bordered
              column={{ xs: 1, md: 2 }}
              data={[
                { label: "Project Title", value: form.name },
                { label: "Lead Owner", value: form.owner },
                { label: "Grid Region", value: form.region },
                { label: "Budget", value: `$${form.budget}k` },
                { label: "Priority", value: form.tier },
                { label: "Rollout Plan", value: form.remark },
              ]}
            />
            <CSpace align="center">
              <CSwitch
                aria-label="Simulate gateway timeout"
                value={simulateFail}
                onValueChange={(val) => setSimulateFail(Boolean(val))}
              />
              <span>Simulate approval gateway timeout (test non-destructive retry)</span>
            </CSpace>
          </CSpace>
        )}
      </CCard>
    </CSpace>
  );
}
