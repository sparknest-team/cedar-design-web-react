import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface TaskItem {
  id: string;
  region: "east" | "south";
  title: string;
  station: string;
  level: "P0" | "P1";
  done: boolean;
}

const initialTasks: TaskItem[] = [
  { id: "SH-101", region: "east", title: "虹桥枢纽 4 号超充桩液冷流量校准", station: "上海虹桥超充站", level: "P0", done: false },
  { id: "HZ-108", region: "east", title: "滨江园区储能阵列晚高峰策略下发确认", station: "杭州滨江储能站", level: "P1", done: false },
  { id: "SZ-204", region: "south", title: "南山科技园换电仓机械臂零点复核", station: "深圳南山换电站", level: "P0", done: false },
];

export default function ProjectDashboard({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [region, setRegion] = useState<"all" | "east" | "south">("all");
  const [tasks, setTasks] = useState(initialTasks);

  const scopedTasks = useMemo(
    () => tasks.filter((item) => region === "all" || item.region === region),
    [region, tasks],
  );
  const pendingCount = scopedTasks.filter((item) => !item.done).length;
  const stationCount = region === "all" ? 48 : region === "east" ? 28 : 20;
  const onlineRate = Number((98.4 + (scopedTasks.length - pendingCount) * 0.4).toFixed(1));

  function handleResolve(id: string) {
    setTasks((prev) => prev.map((item) => (item.id === id ? { ...item, done: true } : item)));
    Message.success(`工单 ${id} 已派单闭环，运行指标已同步刷新`);
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="区域能源运营工作台"
        subtitle="实时监控场站健康度、容量构成与高优待办队列"
        extra={
          <CRadioGroup
            aria-label="区域范围"
            variant="enclosed"
            value={region}
            options={[
              { label: "全部大区", value: "all" },
              { label: "华东集群", value: "east" },
              { label: "华南集群", value: "south" },
            ]}
            onValueChange={(val) => setRegion(val as "all" | "east" | "south")}
          />
        }
      />

      <CGrid cols={{ xs: 1, sm: 2, lg: 4 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="在网场站总数" value={stationCount} suffix="座" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="设备实时在线率" value={onlineRate} precision={1} suffix="%" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="今日累计供电量" value={region === "south" ? 168 : 342} suffix="MWh" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="待人工介入事项" value={pendingCount} suffix="项" />
          </CCard>
        </CGridItem>
      </CGrid>

      <CGrid cols={{ xs: 1, lg: 12 }} colGap={16} rowGap={16}>
        <CGridItem span={{ xs: 1, lg: 5 }}>
          <CSection title="容量负荷构成">
            <CCard>
              <CProgressGroup
                items={[
                  { label: "快充输出中", value: region === "south" ? 64 : 72 },
                  { label: "储能调峰备勤", value: 21 },
                  { label: "例行维护锁止", value: pendingCount * 3 },
                ]}
              />
            </CCard>
          </CSection>
        </CGridItem>

        <CGridItem span={{ xs: 1, lg: 7 }}>
          <CSection title="高优待办队列">
            <CList bordered>
              {scopedTasks.map((task) => (
                <CListItem
                  key={task.id}
                  suffix={
                    <CSpace size="sm">
                      {detailHref && (
                        <CLink data-docs-link href={detailHref(task.id)} status="primary">
                          查看档案
                        </CLink>
                      )}
                      <CButton
                        size="sm"
                        status={task.done ? "default" : "primary"}
                        variant={task.done ? "outline" : "default"}
                        disabled={task.done}
                        onClick={() => handleResolve(task.id)}
                      >
                        {task.done ? "已闭环" : "一键处置"}
                      </CButton>
                    </CSpace>
                  }
                >
                  <CSpace align="center" size="sm" wrap>
                    <CTag color={task.level === "P0" ? "red" : "orange"}>{task.level}</CTag>
                    <strong>{task.title}</strong>
                    <CTag variant="outline">{task.station}</CTag>
                  </CSpace>
                </CListItem>
              ))}
            </CList>
          </CSection>
        </CGridItem>
      </CGrid>
    </CSpace>
  );
}
