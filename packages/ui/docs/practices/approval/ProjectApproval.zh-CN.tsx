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
    title: "华东大区晚高峰动态服务费上调方案",
    applicant: "孟帅",
    amount: "涉及 28 座超充站",
    step: 2,
    status: "pending",
    logs: ["09:40 孟帅 提交配价变更申请", "10:05 计费引擎自动冲突扫描通过"],
  },
  {
    id: "APR-305",
    title: "深圳南山站新增 2 组 100kWh 备品电池包采购",
    applicant: "林悦",
    amount: "¥ 168,000",
    step: 2,
    status: "pending",
    logs: ["11:15 林悦 提交备件增补预算单", "11:30 仓储主管确认安全库存低于阈值"],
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
          ? { ...item, step: 3, status: "approved", logs: ["刚刚 区域主管 审批通过并归档生效", ...item.logs] }
          : item,
      ),
    );
    Message.success(`单据 ${current.id} 已审批通过`);
  }

  function handleReject() {
    if (!comment.trim()) {
      Message.warning("请填写驳回修改意见");
      return;
    }
    setOrders((prev) =>
      prev.map((item) =>
        item.id === current.id
          ? { ...item, status: "rejected", logs: [`刚刚 区域主管 驳回：${comment.trim()}`, ...item.logs] }
          : item,
      ),
    );
    setRejectOpen(false);
    setComment("");
    Message.info(`单据 ${current.id} 已退回申请人修改`);
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="审批与流程流转中心"
        subtitle="主从双栏连续签批，完整记录会签节点与驳回意见"
      />

      <CGrid cols={{ xs: 1, lg: 12 }} colGap={16} rowGap={16}>
        <CGridItem span={{ xs: 1, lg: 4 }}>
          <CSection title={`审批队列 (${orders.length})`}>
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
                      查看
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
                        {item.status === "approved" ? "已通过" : item.status === "rejected" ? "已驳回" : "待审批"}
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
                  驳回修改
                </CButton>
                <CButton
                  status="primary"
                  variant="default"
                  disabled={current.status !== "pending"}
                  onClick={handleApprove}
                >
                  审批通过
                </CButton>
              </CSpace>
            }
          >
            <CSpace direction="column" block size="md">
              <CSteps
                modelValue={current.step}
                status={current.status === "rejected" ? "error" : current.status === "approved" ? "finish" : "process"}
              >
                <CSteps.Step title="发起申请" description={current.applicant} />
                <CSteps.Step title="区域主管复核" description="当前会签节点" />
                <CSteps.Step title="下发归档" description="自动通知生效" />
              </CSteps>

              <CDescriptions
                bordered
                column={{ xs: 1, sm: 2 }}
                data={[
                  { label: "申请人", value: current.applicant },
                  { label: "影响范围 / 金额", value: current.amount },
                  { label: "当前状态", value: current.status === "pending" ? "待区域主管签批" : current.status === "approved" ? "已批准生效" : "已驳回待修改" },
                  { label: "风控预检", value: "无时段重叠与预算超限项" },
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
        title={`驳回单据 · ${current.id}`}
        onOpenChange={setRejectOpen}
        onConfirm={handleReject}
      >
        <CForm layout="vertical">
          <CFormItem label="驳回修改意见" required>
            <CTextarea
              aria-label="驳回修改意见"
              value={comment}
              placeholder="请说明需补充的材料或需调整的参数范围"
              onValueChange={(val) => setComment(val ?? "")}
            />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
