import { useMemo, useState } from "react";
import type { StepStatus, StepsSize, StepsType } from "@cedar-design/ui-react/steps";

export default function StepsVertical() {
  const [current, setCurrent] = useState(2);
  const [stepType, setStepType] = useState<StepsType>("default");
  const [stepSize, setStepSize] = useState<StepsSize>("md");
  const [status, setStatus] = useState<StepStatus>("process");

  const items = useMemo(
    () => [
      {
        title: "提交变更申请",
        description: "10:15 · 孟帅 提交华东超充集群峰谷配价策略变更单",
        detail: "已完成基础参数录入、生效场站范围圈选及历史电价对比快照归档。",
      },
      {
        title: "安全与冲突校验",
        description:
          status === "error" && current === 2
            ? "校验阻断：检测到 2 座场站存在时段重叠规则，请修正后重试"
            : "10:16 · 规则引擎自动完成阈值边界与时段冲突扫描",
        detail: "系统自动校验功率上限、计费精度与相邻时段连续性，防止重叠计费。",
      },
      {
        title: "区域主管复核",
        description: "待华东运营负责人核对收益测算并签署审批意见",
        detail: "支持审批通过、驳回修改或转交二级安全专员会签。",
      },
      {
        title: "分批下发终端生效",
        description: "按灰度批次推送至 42 座在网场站网关并生成审计流水",
        detail: "首批次 5 座站点验证回执正常后，自动完成全量场站策略切换。",
      },
    ],
    [current, status],
  );

  const activeItem = items[current - 1] ?? items[0];

  return (
    <CSpace direction="column" block size="md">
      <CSpace wrap align="center" size="md">
        <CRadioGroup
          aria-label="节点形态"
          variant="enclosed"
          size="sm"
          value={stepType}
          options={[
            { label: "编号节点 (default)", value: "default" },
            { label: "点状节点 (dot)", value: "dot" },
          ]}
          onValueChange={(val) => setStepType(val as StepsType)}
        />
        <CRadioGroup
          aria-label="节点尺寸"
          variant="enclosed"
          size="sm"
          value={stepSize}
          options={[
            { label: "标准尺寸 (md)", value: "md" },
            { label: "紧凑尺寸 (sm)", value: "sm" },
          ]}
          onValueChange={(val) => setStepSize(val as StepsSize)}
        />
        <CRadioGroup
          aria-label="当前步骤状态"
          variant="enclosed"
          size="sm"
          value={status}
          options={[
            { label: "进行中 (process)", value: "process" },
            { label: "异常 (error)", value: "error" },
            { label: "完成 (finish)", value: "finish" },
          ]}
          onValueChange={(val) => setStatus(val as StepStatus)}
        />
      </CSpace>

      <CGrid cols={{ xs: 1, md: 12 }} colGap={24} rowGap={16}>
        <CGridItem span={{ xs: 1, md: 6 }}>
          <CCard>
            <CSteps
              modelValue={current}
              orientation="vertical"
              changeable
              type={stepType}
              size={stepSize}
              status={status}
              onValueChange={setCurrent}
            >
              {items.map((item) => (
                <CSteps.Step key={item.title} title={item.title} description={item.description} />
              ))}
            </CSteps>
          </CCard>
        </CGridItem>

        <CGridItem span={{ xs: 1, md: 6 }}>
          <CCard
            title={`阶段 ${current} / ${items.length} · ${activeItem.title}`}
            titleAction={
              <CTag color={status === "error" ? "red" : status === "finish" ? "green" : "brand"}>
                {status}
              </CTag>
            }
            footer={
              <CSpace>
                <CButton
                  variant="outline"
                  disabled={current <= 1}
                  onClick={() => setCurrent((v) => Math.max(1, v - 1))}
                >
                  上一步
                </CButton>
                <CButton
                  status="primary"
                  variant="default"
                  disabled={current >= items.length}
                  onClick={() => setCurrent((v) => Math.min(items.length, v + 1))}
                >
                  下一步
                </CButton>
              </CSpace>
            }
          >
            <CTypographyParagraph>{activeItem.detail}</CTypographyParagraph>
          </CCard>
        </CGridItem>
      </CGrid>
    </CSpace>
  );
}
