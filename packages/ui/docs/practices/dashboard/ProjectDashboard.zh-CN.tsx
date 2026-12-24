import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

type RegionKey = "all" | "east" | "south";

interface ShiftTask {
  id: string;
  region: Exclude<RegionKey, "all">;
  title: string;
  level: "高优" | "常规";
  done: boolean;
}

const regions = [
  { label: "全部区域", value: "all" },
  { label: "华东大区", value: "east" },
  { label: "华南大区", value: "south" },
];

const initialTasks: ShiftTask[] = [
  { id: "T-101", region: "east", title: "上海虹桥场站 3 号终端离线核查", level: "高优", done: false },
  { id: "T-102", region: "south", title: "深圳南山备件仓周度盘点确认", level: "常规", done: false },
  { id: "T-103", region: "east", title: "苏州工业园峰谷电价策略生效复核", level: "高优", done: false },
  { id: "T-104", region: "south", title: "广州天河场站固件批次升级验收", level: "常规", done: true },
];

const stationStats: Record<RegionKey, { online: number; maintenance: number; fault: number; powerKw: number }> = {
  all: { online: 142, maintenance: 12, fault: 4, powerKw: 38600 },
  east: { online: 86, maintenance: 7, fault: 2, powerKw: 24100 },
  south: { online: 56, maintenance: 5, fault: 2, powerKw: 14500 },
};

export default function ProjectDashboard({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [region, setRegion] = useState<RegionKey>("all");
  const [tasks, setTasks] = useState<ShiftTask[]>(initialTasks);

  const currentStat = stationStats[region];
  const scopedTasks = useMemo(
    () => tasks.filter((item) => region === "all" || item.region === region),
    [region, tasks],
  );
  const pendingCount = useMemo(() => scopedTasks.filter((item) => !item.done).length, [scopedTasks]);

  const distribution = useMemo(
    () => [
      { label: "在线运行", value: currentStat.online, color: "#00b42a" },
      { label: "例行维护", value: currentStat.maintenance, color: "#ff7d00" },
      { label: "故障待修", value: currentStat.fault, color: "#f53f3f" },
    ],
    [currentStat],
  );

  function resolveTask(task: ShiftTask) {
    setTasks((prev) => prev.map((item) => (item.id === task.id ? { ...item, done: true } : item)));
    Message.success(`已办结：${task.title}`);
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="运营工作台"
        subtitle="实时监控在网场站健康度与当日值班待办"
        showBack={false}
        extra={
          <CRadioGroup
            aria-label="区域范围"
            variant="enclosed"
            value={region}
            options={regions}
            onValueChange={(val) => setRegion(val as RegionKey)}
          />
        }
      />

      <CGrid cols={{ xs: 2, md: 4 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="在线场站" value={currentStat.online} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="实时总功率 (kW)" value={currentStat.powerKw} showGroupSeparator />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="故障待修" value={currentStat.fault} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="待办事项" value={pendingCount} />
          </CCard>
        </CGridItem>
      </CGrid>

      <CSection title="场站运行状态构成" description="按当前所选区域实时汇总在网资源状态">
        <CCard>
          <CProgressGroup
            items={distribution}
            max={currentStat.online + currentStat.maintenance + currentStat.fault}
            showText
          />
        </CCard>
      </CSection>

      <CSection title="值班待办清单" description="高优事项需在当班次内闭环">
        <CList>
          {scopedTasks.map((task) => (
            <CListItem key={task.id}>
              <CSpace justify="space-between" align="center" block wrap>
                <CSpace align="center">
                  <CTag color={task.done ? "green" : task.level === "高优" ? "red" : "blue"}>
                    {task.done ? "已办结" : task.level}
                  </CTag>
                  <CTypographyText>
                    {task.id} · {task.title}
                  </CTypographyText>
                </CSpace>
                <CSpace align="center" size="sm">
                  {detailHref && (
                    <CLink data-docs-link href={detailHref(task.id)} status="primary">
                      查看详情
                    </CLink>
                  )}
                  {!task.done && (
                    <CButton size="sm" status="primary" variant="outline" onClick={() => resolveTask(task)}>
                      标记办结
                    </CButton>
                  )}
                </CSpace>
              </CSpace>
            </CListItem>
          ))}
        </CList>
      </CSection>
    </CSpace>
  );
}
