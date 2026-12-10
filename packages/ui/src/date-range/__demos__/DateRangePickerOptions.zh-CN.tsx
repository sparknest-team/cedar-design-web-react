import { useState } from "react";

const modeOptions = [
  { value: "week", label: "周" },
  { value: "month", label: "月" },
  { value: "year", label: "年" },
  { value: "quarter", label: "季度" },
  { value: "time", label: "带时间" },
  { value: "limits", label: "日期限制" },
  { value: "locked", label: "锁定开始日期" },
  { value: "readonly", label: "只读" },
  { value: "compact", label: "窄屏面板" },
  { value: "shortcuts", label: "快捷项与日历视口" },
  { value: "current", label: "当前日期与确认" },
  { value: "clock", label: "内嵌时间配置" },
  { value: "seed", label: "空范围的默认时刻" },
  { value: "footer", label: "自定义面板底部" },
];

export default function DateRangePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <span>面板配置</span>
        <CSelect
          aria-label="面板配置"
          value={mode}
          options={modeOptions}
          clearable={false}
          style={{ width: 220 }}
          onValueChange={(next) => {
            if (typeof next === "string") {
              setMode(next);
              setCommitted("");
            }
          }}
        />
      </CSpace>
      {mode === "compact" && (
        <div style={{ width: 320, maxWidth: "100%" }}>
          <CDateRangePicker showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} onValueChange={record} />
        </div>
      )}
      {mode === "shortcuts" && (
        <CDateRangePicker
          defaultPickerValue="2026-12-01"
          previewShortcut
          shortcuts={[{ label: "交付日", value: ["2026-12-18", "2026-12-22"] }]}
          onValueChange={record}
        />
      )}
      {mode === "current" && (
        <CDateRangePicker
          showCurrent
          showNowButton
          disableConfirm={false}
          showTime
          defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]}
          onValueChange={record}
        />
      )}
      {mode === "clock" && (
        <CDateRangePicker
          showTime
          format="YYYY-MM-DD HH:mm"
          valueFormat="YYYY-MM-DD HH:mm:ss"
          defaultValue={["2026-12-04 09:00:12", "2026-12-05 18:00:34"]}
          timePickerProps={{ format: "hh:mm A", step: { minute: 15 } }}
          onValueChange={record}
        />
      )}
      {mode === "seed" && (
        <CDateRangePicker
          showTime
          rangeGrouping="part"
          disableConfirm={false}
          defaultPickerValue="2026-12-01 00:00:00"
          timePickerProps={{ defaultValue: ["09:15:00", "17:45:00"] }}
          onValueChange={record}
        />
      )}
      {mode === "footer" && <CDateRangePicker renderExtra={() => <p>日期均为本地日期。</p>} onValueChange={record} />}

      {mode === "week" && <CDateRangePicker type="week" defaultValue={["2026-12-04", "2026-12-11"]} onValueChange={record} />}
      {mode === "month" && <CDateRangePicker type="month" defaultValue={["2026-01", "2026-06"]} onValueChange={record} />}
      {mode === "year" && <CDateRangePicker type="year" defaultValue={["2024", "2026"]} onValueChange={record} />}
      {mode === "quarter" && <CDateRangePicker type="quarter" defaultValue={["2026-01", "2026-07"]} onValueChange={record} />}
      {mode === "time" && (
        <CDateRangePicker
          showTime
          disableConfirm={false}
          defaultValue={["2026-12-02 09:30:00", "2026-12-05 18:00:00"]}
          onValueChange={record}
        />
      )}
      {mode === "limits" && (
        <CDateRangePicker
          min="2026-12-01"
          max="2026-12-31"
          disabledDate={(date) => date.getDate() % 2 === 0}
          defaultValue={["2026-12-03", "2026-12-11"]}
          onValueChange={record}
        />
      )}

      {mode === "readonly" && <CDateRangePicker readonly defaultValue={["2026-09-10", "2026-09-15"]} onValueChange={record} />}
      {mode === "locked" ? <EndpointLocks /> : <output>已提交值 · {committed}</output>}
    </CSpace>
  );
}

function EndpointLocks() {
  const [value, setValue] = useState(["2026-09-10", "2026-09-15"]);
  const [lockStart, setLockStart] = useState(true);
  const [lockEnd, setLockEnd] = useState(false);
  const [selections, setSelections] = useState(0);
  const [confirmations, setConfirmations] = useState(0);
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap>
        <CCheckbox checked={lockStart} onValueChange={(v) => setLockStart(v === true)}>锁定开始日期</CCheckbox>
        <CCheckbox checked={lockEnd} onValueChange={(v) => setLockEnd(v === true)}>锁定结束日期</CCheckbox>
      </CSpace>
      <CButton variant="outline" onClick={() => setValue(["2026-09-18", "2026-09-22"])}>外部替换日期</CButton>
      <CDateRangePicker
        value={value}
        rangeGrouping="endpoint"
        disabled={[lockStart, lockEnd]}
        disableConfirm={false}
        onSelect={() => setSelections((n) => n + 1)}
        onConfirm={() => setConfirmations((n) => n + 1)}
        onValueChange={(next) => {
          if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setValue(next);
        }}
      />
      <output>{value.join(" – ")}</output>
      <p role="status">选择次数 · {selections} / 确认次数 · {confirmations}</p>
    </CSpace>
  );
}
