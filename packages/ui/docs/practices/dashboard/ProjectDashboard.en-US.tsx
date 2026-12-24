import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

type RegionKey = "all" | "east" | "south";

interface ShiftTask {
  id: string;
  region: Exclude<RegionKey, "all">;
  title: string;
  level: "High" | "Normal";
  done: boolean;
}

const regions = [
  { label: "All Regions", value: "all" },
  { label: "East Region", value: "east" },
  { label: "South Region", value: "south" },
];

const initialTasks: ShiftTask[] = [
  { id: "T-101", region: "east", title: "Shanghai Hongqiao Hub Terminal #3 offline check", level: "High", done: false },
  { id: "T-102", region: "south", title: "Shenzhen Nanshan Depot weekly inventory check", level: "Normal", done: false },
  { id: "T-103", region: "east", title: "Suzhou Park time-of-use tariff verification", level: "High", done: false },
  { id: "T-104", region: "south", title: "Guangzhou Tianhe Hub batch firmware acceptance", level: "Normal", done: true },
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
      { label: "Online", value: currentStat.online, color: "#00b42a" },
      { label: "Maintenance", value: currentStat.maintenance, color: "#ff7d00" },
      { label: "Fault", value: currentStat.fault, color: "#f53f3f" },
    ],
    [currentStat],
  );

  function resolveTask(task: ShiftTask) {
    setTasks((prev) => prev.map((item) => (item.id === task.id ? { ...item, done: true } : item)));
    Message.success(`Resolved: ${task.title}`);
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Operations Dashboard"
        subtitle="Monitor live station health and current shift tasks"
        showBack={false}
        extra={
          <CRadioGroup
            aria-label="Region scope"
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
            <CStatistic title="Online Stations" value={currentStat.online} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Live Total Power (kW)" value={currentStat.powerKw} showGroupSeparator />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Pending Faults" value={currentStat.fault} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Pending Tasks" value={pendingCount} />
          </CCard>
        </CGridItem>
      </CGrid>

      <CSection title="Station Status Breakdown" description="Live aggregation of network resources in the selected region">
        <CCard>
          <CProgressGroup
            items={distribution}
            max={currentStat.online + currentStat.maintenance + currentStat.fault}
            showText
          />
        </CCard>
      </CSection>

      <CSection title="Shift Action Queue" description="High-priority tasks must be closed within the active shift">
        <CList>
          {scopedTasks.map((task) => (
            <CListItem key={task.id}>
              <CSpace justify="space-between" align="center" block wrap>
                <CSpace align="center">
                  <CTag color={task.done ? "green" : task.level === "High" ? "red" : "blue"}>
                    {task.done ? "Resolved" : task.level}
                  </CTag>
                  <CTypographyText>
                    {task.id} · {task.title}
                  </CTypographyText>
                </CSpace>
                <CSpace align="center" size="sm">
                  {detailHref && (
                    <CLink data-docs-link href={detailHref(task.id)} status="primary">
                      View Details
                    </CLink>
                  )}
                  {!task.done && (
                    <CButton size="sm" status="primary" variant="outline" onClick={() => resolveTask(task)}>
                      Mark Resolved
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
