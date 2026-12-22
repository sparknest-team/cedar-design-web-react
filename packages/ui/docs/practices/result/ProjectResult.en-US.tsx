import { useState } from "react";
import { Message, type ResultStatus } from "@cedar-design/ui-react";

type Mode = "success" | "warning" | "403" | "500";

const configs: Record<Mode, { status: ResultStatus; title: string; subtitle: string; code: string; cta: string }> = {
  success: {
    status: "success",
    title: "Tariff Policy Batch Synced",
    subtitle: "All 42 online supercharge stations in East Grid have activated the updated schedule.",
    code: "RECEIPT-2026-8841",
    cta: "Verify Audit Receipt",
  },
  warning: {
    status: "warning",
    title: "Partial Rollout (2 Gateways Queued)",
    subtitle: "40 stations updated immediately; 2 weak-network gateways queued for background retry.",
    code: "QUEUE-RETRY-02",
    cta: "Retry Queued Gateways",
  },
  "403": {
    status: "403",
    title: "Insufficient High-Voltage Dispatch Role",
    subtitle: "Your account holds East Read-Only Inspector access. Request Regional Dispatch Lead approval.",
    code: "AUTH-ROLE-EAST-OPS",
    cta: "Request Role Access",
  },
  "500": {
    status: "500",
    title: "Telemetry Aggregation Service Timeout",
    subtitle: "Time-series storage is failing over. Retry connection or share the trace ID with on-call SRE.",
    code: "TRACE-9920-503",
    cta: "Retry Connection",
  },
};

export default function ProjectResult({
  detailHref,
  listHref,
}: {
  detailHref?: (id: string) => string;
  listHref?: string;
  formHref?: string;
  dashboardHref?: string;
} = {}) {
  const [mode, setMode] = useState<Mode>("success");
  const current = configs[mode];

  function handlePrimaryAction() {
    if (mode === "500" || mode === "warning") {
      setMode("success");
      Message.success("Retry succeeded — all station gateways synchronized");
    } else {
      Message.success(`Executed: ${current.cta}`);
    }
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Results & Exception Recovery"
        subtitle="Standard feedback templates for receipts, degraded rollouts, 403 blocks, and 500 retries"
        extra={
          <CRadioGroup
            aria-label="Result mode switcher"
            variant="enclosed"
            value={mode}
            options={[
              { label: "Success", value: "success" },
              { label: "Partial Warning", value: "warning" },
              { label: "403 Forbidden", value: "403" },
              { label: "500 Error", value: "500" },
            ]}
            onValueChange={(val) => setMode(val as Mode)}
          />
        }
      />

      <CCard>
        <CResult
          status={current.status}
          title={current.title}
          subtitle={current.subtitle}
          extra={
            <CSpace>
              <CButton status="primary" variant="default" onClick={handlePrimaryAction}>
                {current.cta}
              </CButton>
              {listHref && (
                <CLink data-docs-link href={listHref} status="primary">
                  Back to Station List
                </CLink>
              )}
              {detailHref && (
                <CLink data-docs-link href={detailHref("ST-101")} status="primary">
                  Inspect Linked Order
                </CLink>
              )}
            </CSpace>
          }
        >
          <CDescriptions
            bordered
            column={{ xs: 1, md: 3 }}
            data={[
              { label: "Reference / Trace ID", value: current.code },
              { label: "Timestamp", value: "2026-12-21 17:45:12" },
              { label: "On-Call Unit", value: "East Grid Dispatch Center · Tier-1" },
            ]}
          />
        </CResult>
      </CCard>
    </CSpace>
  );
}
