import { useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface ApprovalOrder {
  id: string;
  title: string;
  applicant: string;
  amount: string;
  step: number;
  status: "pending" | "approved" | "rejected";
  logs: string[];
}

const initialOrders: ApprovalOrder[] = [
  {
    id: "APR-301",
    title: "East Grid Evening Peak Dynamic Service Fee Update",
    applicant: "Liam",
    amount: "28 Supercharge Hubs",
    step: 2,
    status: "pending",
    logs: ["09:40 Liam submitted tariff adjustment", "10:05 Billing rule engine passed conflict scan"],
  },
  {
    id: "APR-305",
    title: "Nanshan Depot Spare 100kWh Battery Pack Restock",
    applicant: "Maya",
    amount: "$24,000",
    step: 2,
    status: "pending",
    logs: ["11:15 Maya submitted spare pack requisition", "11:30 Depot lead verified safety stock threshold"],
  },
];

export default function ProjectApproval() {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedId, setSelectedId] = useState("APR-301");
  const [rejectOpen, setRejectOpen] = useState(false);
  const [comment, setComment] = useState("");

  const current = orders.find((item) => item.id === selectedId) ?? orders[0];

  function handleApprove() {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === current.id
          ? { ...item, step: 3, status: "approved", logs: ["Just now Regional Lead approved and published", ...item.logs] }
          : item,
      ),
    );
    Message.success(`Request ${current.id} approved`);
  }

  function handleReject() {
    if (!comment.trim()) {
      Message.warning("Please enter a rejection reason");
      return;
    }
    setOrders((prev) =>
      prev.map((item) =>
        item.id === current.id
          ? { ...item, status: "rejected", logs: [`Just now Regional Lead rejected: ${comment.trim()}`, ...item.logs] }
          : item,
      ),
    );
    setRejectOpen(false);
    setComment("");
    Message.info(`Request ${current.id} returned for revision`);
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Approvals & Workflow Workbench"
        subtitle="Master-detail queue review with stage tracking and mandatory rejection rationale"
      />

      <CGrid cols={{ xs: 1, lg: 12 }} colGap={16} rowGap={16}>
        <CGridItem span={{ xs: 1, lg: 4 }}>
          <CSection title={`Approval Queue (${orders.length})`}>
            <CList bordered>
              {orders.map((item) => (
                <CListItem
                  key={item.id}
                  suffix={
                    <CButton
                      size="sm"
                      variant={item.id === current.id ? "default" : "text"}
                      status={item.id === current.id ? "primary" : "default"}
                      onClick={() => setSelectedId(item.id)}
                    >
                      Select
                    </CButton>
                  }
                >
                  <CSpace direction="column" size="xs">
                    <CSpace align="center" size="xs">
                      <CTag
                        color={
                          item.status === "approved" ? "green" : item.status === "rejected" ? "red" : "brand"
                        }
                      >
                        {item.status === "approved" ? "Approved" : item.status === "rejected" ? "Rejected" : "Pending"}
                      </CTag>
                      <strong>{item.id}</strong>
                    </CSpace>
                    <span>{item.title}</span>
                  </CSpace>
                </CListItem>
              ))}
            </CList>
          </CSection>
        </CGridItem>

        <CGridItem span={{ xs: 1, lg: 8 }}>
          <CCard
            title={`${current.id} · ${current.title}`}
            footer={
              <CSpace>
                <CButton
                  variant="outline"
                  status="danger"
                  disabled={current.status !== "pending"}
                  onClick={() => setRejectOpen(true)}
                >
                  Reject
                </CButton>
                <CButton
                  status="primary"
                  variant="default"
                  disabled={current.status !== "pending"}
                  onClick={handleApprove}
                >
                  Approve
                </CButton>
              </CSpace>
            }
          >
            <CSpace direction="column" block size="md">
              <CSteps
                modelValue={current.step}
                status={current.status === "rejected" ? "error" : current.status === "approved" ? "finish" : "process"}
              >
                <CSteps.Step title="Submitted" description={current.applicant} />
                <CSteps.Step title="Regional Review" description="Current stage" />
                <CSteps.Step title="Published" description="Auto-notified" />
              </CSteps>

              <CDescriptions
                bordered
                column={{ xs: 1, sm: 2 }}
                data={[
                  { label: "Applicant", value: current.applicant },
                  { label: "Scope / Budget", value: current.amount },
                  { label: "Current Status", value: current.status === "pending" ? "Awaiting Regional Lead" : current.status === "approved" ? "Approved & Active" : "Returned for Revision" },
                  { label: "Policy Pre-check", value: "Passed overlap and budget checks" },
                ]}
              />

              <CTimeline>
                {current.logs.map((entry, idx) => (
                  <CTimelineItem key={idx}>{entry}</CTimelineItem>
                ))}
              </CTimeline>
            </CSpace>
          </CCard>
        </CGridItem>
      </CGrid>

      <CDialog
        open={rejectOpen}
        title={`Reject Request · ${current.id}`}
        onOpenChange={setRejectOpen}
        onConfirm={handleReject}
      >
        <CForm layout="vertical">
          <CFormItem label="Rejection Rationale" required>
            <CTextarea
              aria-label="Rejection Rationale"
              value={comment}
              placeholder="Specify required adjustments before resubmission"
              onValueChange={(val) => setComment(val ?? "")}
            />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
