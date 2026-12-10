import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const rooms = [
  { id: "room-a", label: "会议室 A" },
  { id: "room-b", label: "会议室 B" },
];
const roomHours = [
  { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 540, endMinute: 720 },
  { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 780, endMinute: 1080 },
];
const meetings: SchedulerEvent[] = [
  {
    id: "meeting",
    title: "产品评审",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T11:00:00",
    resourceIds: ["room-a"],
  },
];
const resources = [
  { id: "lin", label: "小林" },
  { id: "chen", label: "小陈" },
  { id: "device", label: "设备" },
];
const weekdayHours = [
  { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 540, endMinute: 1080 },
];
const overrides = [
  { date: "2026-09-12", intervals: [{ startMinute: 540, endMinute: 720 }] },
  {
    date: "2026-09-12",
    resourceIds: ["lin"],
    intervals: [
      { startMinute: 600, endMinute: 720 },
      { startMinute: 780, endMinute: 900 },
    ],
  },
  { date: "2026-09-12", resourceIds: ["device"], intervals: [] },
  { date: "2026-09-30", intervals: [{ startMinute: 540, endMinute: 720 }] },
];
const assignments: SchedulerEvent[] = [
  {
    id: "makeup",
    title: "补班协作任务",
    start: "2026-09-12T10:00:00",
    end: "2026-09-12T11:00:00",
    resourceIds: ["lin", "chen"],
  },
];
export default function SchedulerHours() {
  const [enabled, setEnabled] = useState(true);
  const [roomEvents, setRoomEvents] =
    useState<readonly SchedulerEvent[]>(meetings);
  const [teamEvents, setTeamEvents] =
    useState<readonly SchedulerEvent[]>(assignments);
  const headingStyle = { margin: "0 0 12px", fontSize: 14 };
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
        <section data-comparison-scene="working-hours" style={{ minWidth: 0 }}>
          <h4 style={headingStyle}>工作时间与维护时段</h4>
          <CSpace direction="column" block>
            <CAlert>
              会议室工作日 09:00–12:00、13:00–18:00
              可预约。灰色时段包含午休和非工作时间；新建、拖动和编辑均会校验完整时长。
            </CAlert>
            <CScheduler
              value={roomEvents}
              onValueChange={setRoomEvents}
              defaultDate="2026-09-09"
              defaultMode="resource-day"
              resourceLabel="会议室"
              resources={rooms}
              workingHours={roomHours}
              allowOverlap={false}
            />
          </CSpace>
        </section>
        <section
          data-comparison-scene="date-working-hours"
          style={{ minWidth: 0 }}
        >
          <h4 style={headingStyle}>指定日期工作时间</h4>
          <CSpace direction="column" block>
            <CAlert>
              模拟周六补班：公共时段 09:00–12:00；小林改为
              10:00–12:00、13:00–15:00；设备全天关闭。关闭开关后恢复周一至周五规则。已有任务保留，再次保存时重新校验。
            </CAlert>
            <CCheckbox
              checked={enabled}
              onValueChange={(v) => setEnabled(v === true)}
            >
              启用指定日期时段
            </CCheckbox>
            <CScheduler
              value={teamEvents}
              onValueChange={setTeamEvents}
              defaultDate="2026-09-12"
              defaultMode="resource-day"
              resources={resources}
              workingHours={weekdayHours}
              dateWorkingHours={enabled ? overrides : []}
            />
          </CSpace>
        </section>
      </div>
    </CConfigProvider>
  );
}
