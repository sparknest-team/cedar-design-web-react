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
  { id: "SH-101", region: "east", title: "Calibrate coolant flow on Charger #4", station: "Hongqiao Supercharge Hub", level: "P0", done: false },
  { id: "HZ-108", region: "east", title: "Confirm evening peak-shaving dispatch", station: "Binjiang Storage Park", level: "P1", done: false },
  { id: "SZ-204", region: "south", title: "Verify robotic swap arm zero-point", station: "Nanshan Swap Depot", level: "P0", done: false },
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
    Message.success(`Work order ${id} resolved and KPIs recalculated`);
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Regional Energy Operations Workbench"
        subtitle="Monitor station health, capacity breakdown, and priority interventions in real time"
        extra={
          <CRadioGroup
            aria-label="Region scope"
            variant="enclosed"
            value={region}
            options={[
              { label: "All Regions", value: "all" },
              { label: "East Grid", value: "east" },
              { label: "South Grid", value: "south" },
            ]}
            onValueChange={(val) => setRegion(val as "all" | "east" | "south")}
          />
        }
      />

      <CGrid cols={{ xs: 1, sm: 2, lg: 4 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="Active Stations" value={stationCount} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Online Availability" value={onlineRate} precision={1} suffix="%" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Energy Delivered Today" value={region === "south" ? 168 : 342} suffix="MWh" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Pending Interventions" value={pendingCount} />
          </CCard>
        </CGridItem>
      </CGrid>

      <CGrid cols={{ xs: 1, lg: 12 }} colGap={16} rowGap={16}>
        <CGridItem span={{ xs: 1, lg: 5 }}>
          <CSection title="Capacity Breakdown">
            <CCard>
              <CProgressGroup
                items={[
                  { label: "Fast-charging output", value: region === "south" ? 64 : 72 },
                  { label: "Peak-shaving reserve", value: 21 },
                  { label: "Maintenance lockout", value: pendingCount * 3 },
                ]}
              />
            </CCard>
          </CSection>
        </CGridItem>

        <CGridItem span={{ xs: 1, lg: 7 }}>
          <CSection title="Priority Action Queue">
            <CList bordered>
              {scopedTasks.map((task) => (
                <CListItem
                  key={task.id}
                  suffix={
                    <CSpace size="sm">
                      {detailHref && (
                        <CLink data-docs-link href={detailHref(task.id)} status="primary">
                          Inspect
                        </CLink>
                      )}
                      <CButton
                        size="sm"
                        status={task.done ? "default" : "primary"}
                        variant={task.done ? "outline" : "default"}
                        disabled={task.done}
                        onClick={() => handleResolve(task.id)}
                      >
                        {task.done ? "Resolved" : "Dispatch"}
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
