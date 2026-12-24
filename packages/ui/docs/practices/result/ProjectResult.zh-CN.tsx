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
    title: "配价策略已发布生效",
    subtitle: "单号 PRC-2026-1208 · 已同步下发至华东 42 座场站终端",
    primary: "查看生效场站",
    secondary: "返回策略列表",
  },
  forbidden: {
    status: "warning",
    title: "403 暂无访问权限",
    subtitle: "当前账号缺少「资产调拨审批 (asset:approve)」角色授权，请联系部门管理员或发起权限申请。",
    primary: "发起权限申请",
    secondary: "返回工作台",
  },
  error: {
    status: "danger",
    title: "网关状态同步失败",
    subtitle: "TraceID: 9f82c4e1 · 上游设备指令中心响应超时，请稍后重试。",
    primary: "立即重试",
    secondary: "复制诊断信息",
  },
  notfound: {
    status: "question",
    title: "404 页面不存在或已迁移",
    subtitle: "你访问的路由地址可能已变更，请从左侧导航重新进入对应业务模块。",
    primary: "回到首页",
    secondary: "打开场景总览",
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
    Message.info(`已触发动作：${label}`);
  }

  const current = scene === "empty" ? null : presets[scene];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="结果与异常恢复规范"
        subtitle="覆盖办理回执、403 无权限、500 故障重试、404 与筛选空态"
        showBack={false}
        extra={
          <CRadioGroup
            aria-label="结果场景切换"
            variant="enclosed"
            value={scene}
            options={[
              { label: "办理成功", value: "success" },
              { label: "403 无权限", value: "forbidden" },
              { label: "服务异常", value: "error" },
              { label: "404 丢失", value: "notfound" },
              { label: "筛选空态", value: "empty" },
            ]}
            onValueChange={(val) => setScene(val as SceneKey)}
          />
        }
      />

      {scene === "empty" || !current ? (
        <CCard>
          <CEmpty description="当前筛选条件下未找到匹配记录">
            <CSpace>
              <CButton status="primary" variant="outline" onClick={() => triggerAction("清空筛选条件")}>
                清空筛选条件
              </CButton>
              {listHref && (
                <CLink data-docs-link href={listHref} status="primary">
                  返回查询列表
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
                    查看单据详情
                  </CLink>
                )}
                {scene === "forbidden" && dashboardHref && (
                  <CLink data-docs-link href={dashboardHref} status="primary">
                    打开运营工作台
                  </CLink>
                )}
                {listHref && (
                  <CLink data-docs-link href={listHref} status="primary">
                    进入场站列表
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
