import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

const DRAFT_KEY = "cedar-react-practice-step-form-zh";

interface ProjectFormState {
  name: string;
  owner: string;
  category: string;
  budget: number;
  period: string[];
  description: string;
}

const people = [
  { label: "孟帅（平台架构组）", value: "孟帅" },
  { label: "吴甲明（体验设计组）", value: "吴甲明" },
  { label: "陈琳（场站运营组）", value: "陈琳" },
];

const initialForm: ProjectFormState = {
  name: "",
  owner: "孟帅",
  category: "工程研发",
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
      { label: "项目名称", value: form.name || "-" },
      { label: "负责人", value: form.owner || "-" },
      { label: "业务类型", value: form.category },
      { label: "预算金额", value: `${Number(form.budget).toLocaleString("zh-CN")} 元` },
      { label: "执行周期", value: Array.isArray(form.period) && form.period.length ? form.period.join(" 至 ") : "-" },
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
    Message.success("草稿已保存，刷新后可一键恢复");
  }

  function restoreDraft() {
    const snapshot = savedDraft ?? readSavedDraft();
    if (!snapshot) return;
    setForm({ ...snapshot, period: [...(snapshot.period || [])] });
    Message.info("已恢复上次保存的草稿");
  }

  function nextStep() {
    if (step === 0 && (!form.name.trim() || !form.owner)) {
      Message.warning("请完整填写项目名称与负责人");
      return;
    }
    if (step === 1 && (Number(form.budget) < 0 || !form.period?.length)) {
      Message.warning("请设置合理的预算金额与执行周期");
      return;
    }
    setSubmitError("");
    setStep((s) => s + 1);
  }

  function submitForm() {
    if (simulateFail) {
      setSubmitError("网关超时：模拟提交失败，关闭开关后可直接重试");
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
        title="立项分步申请"
        subtitle="分阶段校验、草稿恢复与确认页失败重试"
        showBack={false}
        extra={
          step < 3 ? (
            <CSpace>
              {savedDraft && (
                <CButton variant="outline" onClick={restoreDraft}>
                  恢复已存草稿
                </CButton>
              )}
              <CButton variant="outline" onClick={saveDraft}>
                保存草稿
              </CButton>
            </CSpace>
          ) : undefined
        }
      />

      <CCard>
        <CSteps modelValue={step + 1} status={step === 3 ? "finish" : "process"}>
          <CStep description="名称与归属">基础信息</CStep>
          <CStep description="排期与经费">周期与预算</CStep>
          <CStep description="提交前复核">核对提交</CStep>
          <CStep description="流程回执">办理完成</CStep>
        </CSteps>
      </CCard>

      {step === 0 && (
        <CCard
          title="第一步：填写基础信息"
          footer={
            <CButton status="primary" variant="default" onClick={nextStep}>
              下一步：周期与预算
            </CButton>
          }
        >
          <CForm layout="vertical">
            <CFormItem label="项目名称" required>
              <CInput
                aria-label="项目名称"
                value={form.name}
                placeholder="例如：华东换电站冬季巡检专项"
                clearable
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </CFormItem>
            <CGrid cols={{ xs: 1, md: 2 }} colGap={16}>
              <CGridItem>
                <CFormItem label="项目负责人" required>
                  <CPeopleSelect
                    aria-label="项目负责人"
                    value={form.owner}
                    options={people}
                    placeholder="选择负责人"
                    onValueChange={(val) => setForm({ ...form, owner: String(val ?? "") })}
                  />
                </CFormItem>
              </CGridItem>
              <CGridItem>
                <CFormItem label="业务类型">
                  <CSelect
                    aria-label="业务类型"
                    value={form.category}
                    options={[
                      { label: "工程研发", value: "工程研发" },
                      { label: "现场运营", value: "现场运营" },
                      { label: "设计体验", value: "设计体验" },
                    ]}
                    onValueChange={(val) => setForm({ ...form, category: String(val ?? "工程研发") })}
                  />
                </CFormItem>
              </CGridItem>
            </CGrid>
            <CFormItem label="立项说明">
              <CTextarea
                aria-label="立项说明"
                value={form.description}
                placeholder="简述交付目标与验收口径"
                onValueChange={(val) => setForm({ ...form, description: val ?? "" })}
              />
            </CFormItem>
          </CForm>
        </CCard>
      )}

      {step === 1 && (
        <CCard
          title="第二步：设置周期与预算"
          footer={
            <CSpace>
              <CButton variant="outline" onClick={() => setStep(0)}>
                上一步
              </CButton>
              <CButton status="primary" variant="default" onClick={nextStep}>
                下一步：核对提交
              </CButton>
            </CSpace>
          }
        >
          <CForm layout="vertical">
            <CGrid cols={{ xs: 1, md: 2 }} colGap={16}>
              <CGridItem>
                <CFormItem label="预算金额 (元)" required>
                  <CInputNumber
                    aria-label="预算金额 (元)"
                    value={form.budget}
                    min={0}
                    step={2000}
                    onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
                  />
                </CFormItem>
              </CGridItem>
              <CGridItem>
                <CFormItem label="起止日期" required>
                  <CDateRange
                    aria-label="起止日期"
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
          title="第三步：核对立项摘要"
          footer={
            <CSpace>
              <CButton variant="outline" onClick={() => setStep(1)}>
                返回修改
              </CButton>
              <CButton status="primary" variant="default" onClick={submitForm}>
                确认提交
              </CButton>
            </CSpace>
          }
        >
          <CSpace direction="column" block size="md">
            {submitError && <CAlert status="danger" title={submitError} />}
            <CDescriptions data={summaryItems} column={{ xs: 1, md: 2 }} />
            <CCheckbox checked={simulateFail} onValueChange={(v) => setSimulateFail(Boolean(v))}>
              模拟服务端超时失败（验证就地重试）
            </CCheckbox>
          </CSpace>
        </CCard>
      )}

      {step === 3 && (
        <CCard>
          <CResult
            status="success"
            title="立项申请已提交"
            subtitle={`单据编号 ${createdKey} 已生成并自动清理本地草稿`}
            extra={
              <CSpace>
                <CButton variant="outline" onClick={resetAll}>
                  继续新建
                </CButton>
                {detailHref && (
                  <CLink data-docs-link href={detailHref(createdKey)} status="primary">
                    查看详情页
                  </CLink>
                )}
                {resultHref && (
                  <CLink data-docs-link href={resultHref(createdKey)} status="primary">
                    查看回执页
                  </CLink>
                )}
                {!detailHref && !resultHref && (
                  <CButton
                    status="primary"
                    variant="default"
                    onClick={() => Message.info(`正在打开单据 ${createdKey} 详情`)}
                  >
                    查看详情页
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
