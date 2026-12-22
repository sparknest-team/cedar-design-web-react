import { useState } from "react";
import { Message } from "@cedar-design/ui-react";

const DRAFT_KEY = "cedar-react-practice-step-form-zh";

interface FormDraft {
  name: string;
  owner: string;
  region: string;
  budget: number;
  tier: string;
  remark: string;
}

const defaultForm: FormDraft = {
  name: "虹桥枢纽二期液冷超充扩容专项",
  owner: "孟帅",
  region: "华东电网辖区",
  budget: 180,
  tier: "P0 重点保供",
  remark: "新增 6 台 600kW 液冷终端并接入园区储能削峰策略。",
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
      Message.success("草稿已保存至本地");
    } catch {
      Message.warning("当前环境暂不支持本地存储");
    }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) {
        Message.info("暂无已保存的草稿");
        return;
      }
      const parsed = JSON.parse(raw) as { step?: number; form?: FormDraft };
      if (parsed.form) setForm(parsed.form);
      if (parsed.step) setStep(parsed.step);
      Message.success("已恢复上次保存的草稿");
    } catch {
      Message.warning("草稿读取失败");
    }
  }

  function handleNext() {
    if (step === 1 && (!form.name.trim() || !form.owner.trim())) {
      setErrorMsg("请完整填写专项名称与负责人后再进入下一步");
      return;
    }
    setErrorMsg("");
    setStep((s) => Math.min(3, s + 1));
  }

  function handleSubmit() {
    if (simulateFail) {
      setErrorMsg("审批网关连接超时（模拟故障），您的填写内容已完整保留，请关闭故障开关后重试。");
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
          title="扩容立项申请已提交审批"
          subtitle={`立项单号：${submittedId} · 预计 2 小时内完成区域负责人复核`}
          extra={
            <CSpace>
              <CButton
                variant="outline"
                onClick={() => {
                  setSubmittedId("");
                  setStep(1);
                }}
              >
                再次发起立项
              </CButton>
              {resultHref && (
                <CLink data-docs-link href={resultHref(submittedId)} status="primary">
                  查看回执页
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
        title="场站扩容立项申请"
        subtitle="三步引导录入、草稿恢复与提交异常原地重试"
        extra={
          <CSpace>
            <CButton variant="outline" onClick={restoreDraft}>
              恢复草稿
            </CButton>
            <CButton variant="outline" onClick={saveDraft}>
              保存草稿
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CSteps modelValue={step} status={errorMsg ? "error" : "process"}>
          <CSteps.Step title="基础资料" description="场站与责任人" />
          <CSteps.Step title="预算与等级" description="投资额与保供级别" />
          <CSteps.Step title="核对并提交" description="参数确认与下发" />
        </CSteps>
      </CCard>

      {errorMsg && <CAlert status="danger" title={errorMsg} />}

      <CCard
        footer={
          <CSpace>
            {step > 1 && (
              <CButton variant="outline" onClick={() => { setErrorMsg(""); setStep((s) => s - 1); }}>
                上一步
              </CButton>
            )}
            {step < 3 ? (
              <CButton status="primary" variant="default" onClick={handleNext}>
                下一步
              </CButton>
            ) : (
              <CButton status="primary" variant="default" onClick={handleSubmit}>
                提交立项申请
              </CButton>
            )}
          </CSpace>
        }
      >
        {step === 1 && (
          <CForm layout="vertical">
            <CFormItem label="专项名称" required>
              <CInput
                aria-label="专项名称"
                value={form.name}
                placeholder="请输入扩容专项名称"
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="项目负责人" required>
              <CInput
                aria-label="项目负责人"
                value={form.owner}
                placeholder="请输入负责人姓名"
                onValueChange={(val) => setForm({ ...form, owner: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="所属电网辖区">
              <CRadioGroup
                aria-label="所属电网辖区"
                variant="enclosed"
                value={form.region}
                options={["华东电网辖区", "华南电网辖区", "华北电网辖区"]}
                onValueChange={(val) => setForm({ ...form, region: String(val) })}
              />
            </CFormItem>
          </CForm>
        )}

        {step === 2 && (
          <CForm layout="vertical">
            <CFormItem label="预算额度（万元）" required>
              <CInputNumber
                aria-label="预算额度"
                value={form.budget}
                min={10}
                max={5000}
                onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
              />
            </CFormItem>
            <CFormItem label="保供优先级">
              <CRadioGroup
                aria-label="保供优先级"
                variant="enclosed"
                value={form.tier}
                options={["P0 重点保供", "P1 常规扩容", "P2 储备规划"]}
                onValueChange={(val) => setForm({ ...form, tier: String(val) })}
              />
            </CFormItem>
            <CFormItem label="建设方案说明">
              <CTextarea
                aria-label="建设方案说明"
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
                { label: "专项名称", value: form.name },
                { label: "项目负责人", value: form.owner },
                { label: "电网辖区", value: form.region },
                { label: "预算额度", value: `${form.budget} 万元` },
                { label: "保供级别", value: form.tier },
                { label: "方案说明", value: form.remark },
              ]}
            />
            <CSpace align="center">
              <CSwitch
                aria-label="模拟网关超时"
                value={simulateFail}
                onValueChange={(val) => setSimulateFail(Boolean(val))}
              />
              <span>模拟审批网关超时（验证失败保留现场与重试恢复）</span>
            </CSpace>
          </CSpace>
        )}
      </CCard>
    </CSpace>
  );
}
