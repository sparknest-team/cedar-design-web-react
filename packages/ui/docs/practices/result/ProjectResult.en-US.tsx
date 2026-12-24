import { useState } from "react";
import { Message, type ResultStatus } from "@cedar-design/ui-react";

type SceneKey = "success" | "forbidden" | "error" | "notfound" | "empty";

interface PresetConfig {
  status: ResultStatus;
  title: string;
  subtitle: string;
  primary: string;
  secondary: string;
}

const presets: Record<Exclude<SceneKey, "empty">, PresetConfig> = {
  success: {
    status: "success",
    title: "Tariff Policy Published",
    subtitle: "Order PRC-2026-1208 · Synced to 42 station terminals across East Region",
    primary: "View Active Stations",
    secondary: "Back to Policy List",
  },
  forbidden: {
    status: "warning",
    title: "403 Access Denied",
    subtitle:
      "Your account lacks the \"Asset Transfer Approval (asset:approve)\" role. Contact your administrator or request permission.",
    primary: "Request Permission",
    secondary: "Back to Dashboard",
  },
  error: {
    status: "danger",
    title: "Gateway Sync Failed",
    subtitle: "TraceID: 9f82c4e1 · Upstream device command center timed out. Please retry shortly.",
    primary: "Retry Now",
    secondary: "Copy Diagnostics",
  },
  notfound: {
    status: "question",
    title: "404 Page Not Found or Moved",
    subtitle: "The route you visited may have changed. Re-enter the target module from the side navigation.",
    primary: "Back to Home",
    secondary: "Open Scenario Overview",
  },
};

export default function ProjectResult({
  detailHref,
  listHref,
  dashboardHref,
}: {
  detailHref?: (id: string) => string;
  listHref?: string;
  formHref?: string;
  dashboardHref?: string;
} = {}) {
  const [scene, setScene] = useState<SceneKey>("success");

  function triggerAction(label: string) {
    Message.info(`Triggered action: ${label}`);
  }

  const current = scene === "empty" ? null : presets[scene];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Results & Exception Recovery"
        subtitle="Standardized receipts, 403 forbidden, 500 error retry, 404 missing routes, and empty filters"
        showBack={false}
        extra={
          <CRadioGroup
            aria-label="Result scene switcher"
            variant="enclosed"
            value={scene}
            options={[
              { label: "Success", value: "success" },
              { label: "403 Forbidden", value: "forbidden" },
              { label: "Service Error", value: "error" },
              { label: "404 Missing", value: "notfound" },
              { label: "Empty Filter", value: "empty" },
            ]}
            onValueChange={(val) => setScene(val as SceneKey)}
          />
        }
      />

      {scene === "empty" || !current ? (
        <CCard>
          <CEmpty description="No matching records found under the active filters">
            <CSpace>
              <CButton status="primary" variant="outline" onClick={() => triggerAction("Clear Filters")}>
                Clear Filters
              </CButton>
              {listHref && (
                <CLink data-docs-link href={listHref} status="primary">
                  Back to Query List
                </CLink>
              )}
            </CSpace>
          </CEmpty>
        </CCard>
      ) : (
        <CCard>
          <CResult
            status={current.status}
            title={current.title}
            subtitle={current.subtitle}
            extra={
              <CSpace wrap>
                <CButton variant="outline" onClick={() => triggerAction(current.secondary)}>
                  {current.secondary}
                </CButton>
                <CButton status="primary" variant="default" onClick={() => triggerAction(current.primary)}>
                  {current.primary}
                </CButton>
                {scene === "success" && detailHref && (
                  <CLink data-docs-link href={detailHref("PRC-2026-1208")} status="primary">
                    View Order Details
                  </CLink>
                )}
                {scene === "forbidden" && dashboardHref && (
                  <CLink data-docs-link href={dashboardHref} status="primary">
                    Open Dashboard
                  </CLink>
                )}
                {listHref && (
                  <CLink data-docs-link href={listHref} status="primary">
                    Open Station List
                  </CLink>
                )}
              </CSpace>
            }
          />
        </CCard>
      )}
    </CSpace>
  );
}
