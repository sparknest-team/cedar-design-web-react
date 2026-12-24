import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface ApprovalOrder {
  id: string;
  title: string;
  applicant: string;
  dept: string;
  amount: string;
  status: "待审批" | "已通过" | "已驳回";
  step: number;
  remark: string;
}

const initialOrders: ApprovalOrder[] = [
  {
    id: "APR-301",
    title: "华东超充站高峰服务费配价调整",
    applicant: "陈琳",
    dept: "场站运营组",
    amount: "0.45 → 0.38 元/kWh",
    status: "待审批",
    step: 2,
    remark: "",
  },
  {
    id: "APR-302",
    title: "上海嘉定仓 100kWh 应急备件调拨",
    applicant: "吴甲明",
    dept: "现场排障组",
    amount: "4 套液冷枪线组件",
    status: "待审批",
    step: 2,
    remark: "",
  },
  {
    id: "APR-303",
    title: "生产环境告警平台只读权限开通",
    applicant: "孟帅",
    dept: "平台架构组",
    amount: "角色：occ:viewer",
    status: "已通过",
    step: 3,
    remark: "符合最小权限原则，予以开通",
  },
];

export default function ProjectApproval() {
  const [tab, setTab] = useState<string | number>("pending");
  const [splitSize, setSplitSize] = useState<number | string>(0.36);
  const [comment, setComment] = useState("");
  const [orders, setOrders] = useState<ApprovalOrder[]>(initialOrders);
  const [activeId, setActiveId] = useState("APR-301");

  const queue = useMemo(
    () => orders.filter((o) => (tab === "pending" ? o.status === "待审批" : o.status !== "待审批")),
    [orders, tab],
  );
  const current = useMemo(
    () => queue.find((o) => o.id === activeId) ?? queue[0] ?? null,
    [queue, activeId],
  );

  function decide(approved: boolean) {
    if (!current) return;
    if (!approved && !comment.trim()) {
      Message.warning("驳回单据时请填写明确的驳回意见");
      return;
    }
    const nextStatus: ApprovalOrder["status"] = approved ? "已通过" : "已驳回";
    const nextOrders = orders.map((o) =>
      o.id === current.id
        ? {
            ...o,
            status: nextStatus,
            step: approved ? 3 : 2,
            remark: comment.trim() || (approved ? "同意按计划执行" : ""),
          }
        : o,
    );
    const nextQueue = nextOrders.filter((o) => (tab === "pending" ? o.status === "待审批" : o.status !== "待审批"));
    setOrders(nextOrders);
    Message.success(`${current.id} ${nextStatus}`);
    setComment("");
    setActiveId(nextQueue[0]?.id ?? "");
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="流程审批中心"
        subtitle="Split 主从同屏核对单据明细与连续审批"
        showBack={false}
      />

      <CTabs value={tab} onValueChange={setTab} tabListAriaLabel="审批队列">
        <CTabPane name="pending" title="待我审批" />
        <CTabPane name="done" title="我已处理" />
      </CTabs>

      {!queue.length ? (
        <CCard>
          <CEmpty description="当前队列暂无审批单据" />
        </CCard>
      ) : (
        <CCard>
          <CSplit
            size={splitSize}
            onSizeChange={setSplitSize}
            min="200px"
            style={{ minHeight: 320, width: "100%" }}
            ariaLabel="调整审批列表宽度"
            first={
              <CList>
                {queue.map((item) => (
                  <CListItem key={item.id}>
                    <CSpace direction="column" size="xs" block>
                      <CSpace justify="space-between" block>
                        <CTag color={item.status === "已通过" ? "green" : item.status === "已驳回" ? "red" : "brand"}>
                          {item.status}
                        </CTag>
                        <CButton size="sm" variant="outline" onClick={() => setActiveId(item.id)}>
                          查看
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
                    status={current.status === "已通过" ? "finish" : current.status === "已驳回" ? "error" : "process"}
                  >
                    <CStep description="申请人提交">发起申请</CStep>
                    <CStep description="负责人复核">主管审批</CStep>
                    <CStep description="自动下发">归档生效</CStep>
                  </CSteps>

                  <CDescriptions
                    column={{ xs: 1, md: 2 }}
                    data={[
                      { label: "审批单号", value: current.id },
                      { label: "申请人", value: `${current.applicant} (${current.dept})` },
                      { label: "变更内容", value: current.amount },
                      { label: "审批结论", value: current.remark || "待签署意见" },
                    ]}
                  />

                  {current.status === "待审批" && (
                    <CSpace direction="column" block size="sm">
                      <CTextarea
                        aria-label="审批意见"
                        value={comment}
                        placeholder="请输入审批意见（驳回时必填）"
                        onValueChange={(val) => setComment(val ?? "")}
                      />
                      <CSpace>
                        <CButton status="danger" variant="outline" onClick={() => decide(false)}>
                          驳回修改
                        </CButton>
                        <CButton status="primary" variant="default" onClick={() => decide(true)}>
                          审批通过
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
