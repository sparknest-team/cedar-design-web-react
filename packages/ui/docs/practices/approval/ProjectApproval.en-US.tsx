import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface ApprovalOrder {
  id: string;
  title: string;
  applicant: string;
  dept: string;
  summary: string;
  status: "Pending" | "Approved" | "Rejected";
  step: number;
  remark: string;
}

const initialOrders: ApprovalOrder[] = [
  {
    id: "APR-301",
    title: "East Grid Peak Tariff Update",
    applicant: "Emma",
    dept: "Station Operations",
    summary: "0.45 -> 0.38 USD/kWh",
    status: "Pending",
    step: 2,
    remark: "",
  },
  {
    id: "APR-302",
    title: "Liquid-Cooled Cable Allocation",
    applicant: "Noah",
    dept: "Field Service",
    summary: "4 units to Suzhou Hub",
    status: "Pending",
    step: 2,
    remark: "",
  },
  {
    id: "APR-303",
    title: "OCC Read-Only Access Grant",
    applicant: "Liam",
    dept: "Platform Architecture",
    summary: "Role: occ:viewer",
    status: "Approved",
    step: 3,
    remark: "Approved under least-privilege policy",
  },
];

export default function ProjectApproval() {
  const [tab, setTab] = useState<string | number>("pending");
  const [splitSize, setSplitSize] = useState<number | string>(0.36);
  const [comment, setComment] = useState("");
  const [orders, setOrders] = useState<ApprovalOrder[]>(initialOrders);
  const [activeId, setActiveId] = useState("APR-301");

  const queue = useMemo(
    () => orders.filter((o) => (tab === "pending" ? o.status === "Pending" : o.status !== "Pending")),
    [orders, tab],
  );
  const current = useMemo(
    () => queue.find((o) => o.id === activeId) ?? queue[0] ?? null,
    [queue, activeId],
  );

  function decide(approved: boolean) {
    if (!current) return;
    if (!approved && !comment.trim()) {
      Message.warning("Enter a rejection reason before rejecting");
      return;
    }
    const nextStatus: ApprovalOrder["status"] = approved ? "Approved" : "Rejected";
    const nextOrders = orders.map((o) =>
      o.id === current.id
        ? {
            ...o,
            status: nextStatus,
            step: approved ? 3 : 2,
            remark: comment.trim() || "Approved as submitted",
          }
        : o,
    );
    const nextQueue = nextOrders.filter((o) => (tab === "pending" ? o.status === "Pending" : o.status !== "Pending"));
    setOrders(nextOrders);
    Message.success(`${current.id} ${nextStatus}`);
    setComment("");
    setActiveId(nextQueue[0]?.id ?? "");
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Approval Center"
        subtitle="Master-detail review queue with workflow step tracking"
        showBack={false}
      />

      <CTabs value={tab} onValueChange={setTab} tabListAriaLabel="Approval queues">
        <CTabPane name="pending" title="Pending Review" />
        <CTabPane name="done" title="Processed" />
      </CTabs>

      {!queue.length ? (
        <CCard>
          <CEmpty description="No requests in this queue" />
        </CCard>
      ) : (
        <CCard>
          <CSplit
            size={splitSize}
            onSizeChange={setSplitSize}
            min="200px"
            style={{ minHeight: 320, width: "100%" }}
            ariaLabel="Resize approval queue"
            first={
              <CList>
                {queue.map((item) => (
                  <CListItem key={item.id}>
                    <CSpace direction="column" size="xs" block>
                      <CSpace justify="space-between" block>
                        <CTag color={item.status === "Approved" ? "green" : item.status === "Rejected" ? "red" : "brand"}>
                          {item.status}
                        </CTag>
                        <CButton size="sm" variant="outline" onClick={() => setActiveId(item.id)}>
                          Select
                        </CButton>
                      </CSpace>
                      <CTypographyText>{item.title}</CTypographyText>
                      <CTypographyText status="secondary">
                        {item.id} · {item.applicant}
                      </CTypographyText>
                    </CSpace>
                  </CListItem>
                ))}
              </CList>
            }
            second={
              current && (
                <CSpace direction="column" block size="md" style={{ paddingLeft: 16 }}>
                  <CSteps
                    modelValue={current.step}
                    status={current.status === "Approved" ? "finish" : current.status === "Rejected" ? "error" : "process"}
                  >
                    <CStep description="Submitted">Drafted</CStep>
                    <CStep description="Manager review">Approval</CStep>
                    <CStep description="Published">Effective</CStep>
                  </CSteps>

                  <CDescriptions
                    column={{ xs: 1, md: 2 }}
                    data={[
                      { label: "Request ID", value: current.id },
                      { label: "Applicant", value: `${current.applicant} (${current.dept})` },
                      { label: "Change Summary", value: current.summary },
                      { label: "Decision Note", value: current.remark || "Awaiting review" },
                    ]}
                  />

                  {current.status === "Pending" && (
                    <CSpace direction="column" block size="sm">
                      <CTextarea
                        aria-label="Review comment"
                        value={comment}
                        placeholder="Review comment (required when rejecting)"
                        onValueChange={(val) => setComment(val ?? "")}
                      />
                      <CSpace>
                        <CButton status="danger" variant="outline" onClick={() => decide(false)}>
                          Reject
                        </CButton>
                        <CButton status="primary" variant="default" onClick={() => decide(true)}>
                          Approve
                        </CButton>
                      </CSpace>
                    </CSpace>
                  )}
                </CSpace>
              )
            }
          />
        </CCard>
      )}
    </CSpace>
  );
}
