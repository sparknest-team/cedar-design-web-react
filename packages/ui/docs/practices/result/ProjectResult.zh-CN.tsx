import { useState } from "react";
import { Message, type ResultStatus } from "@cedar-design/ui-react";

type Mode = "success" | "warning" | "403" | "500";

const configs: Record<Mode, { status: ResultStatus; title: string; subtitle: string; code: string; cta: string }> = {
  success: {
    status: "success",
    title: "电价策略批次下发成功",
    subtitle: "华东大区 42 座在网超充站已完成峰谷费率表同步并生成审计回执。",
    code: "RECEIPT-2026-8841",
    cta: "核对策略生效流水",
  },
  warning: {
    status: "warning",
    title: "策略部分生效（2 座场站离线待补发）",
    subtitle: "40 座场站已实时生效，2 座场站因隧道弱网已转入后台断点续传队列。",
    code: "QUEUE-RETRY-02",
    cta: "立即触发补发",
  },
  "403": {
    status: "403",
    title: "暂无跨大区高压配电参数修改权限",
    subtitle: "当前账号仅具备「华东只读巡检员」角色，修改需申请「区域调度主管」授权。",
    code: "AUTH-ROLE-EAST-OPS",
    cta: "一键发起权限申请",
  },
  "500": {
    status: "500",
    title: "边缘遥测聚合服务响应超时",
    subtitle: "时序数据库节点正在主从切换，请稍后重试或复制诊断单号联系值班 SRE。",
    code: "TRACE-9920-503",
    cta: "重新拉取遥测连接",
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
      Message.success("重试成功，全部节点已恢复正常同步");
    } else {
      Message.success(`已执行：${current.cta}`);
    }
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="业务结果与异常恢复"
        subtitle="覆盖成功回执、部分降级、403 权限申请与 500 故障自愈"
        extra={
          <CRadioGroup
            aria-label="结果态切换"
            variant="enclosed"
            value={mode}
            options={[
              { label: "提交成功", value: "success" },
              { label: "部分降级", value: "warning" },
              { label: "403 无权限", value: "403" },
              { label: "500 服务异常", value: "500" },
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
                  返回场站列表
                </CLink>
              )}
              {detailHref && (
                <CLink data-docs-link href={detailHref("ST-101")} status="primary">
                  查看关联单据
                </CLink>
              )}
            </CSpace>
          }
        >
          <CDescriptions
            bordered
            column={{ xs: 1, md: 3 }}
            data={[
              { label: "追踪/回执编号", value: current.code },
              { label: "触发时间", value: "2026-12-21 17:45:12" },
              { label: "责任值班组", value: "华东能源调度中心 · 一线值班组" },
            ]}
          />
        </CResult>
      </CCard>
    </CSpace>
  );
}
