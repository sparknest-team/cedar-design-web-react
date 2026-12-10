import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNow, setShowNow] = useState(true);
  const [exchangeTime, setExchangeTime] = useState(true);
  const [draft, setDraft] = useState(["2025-01-05 09:00", "2025-01-10 18:00"]);
  const [saved, setSaved] = useState(draft);

  return (
    <CSpace direction="column" size={16}>
      <section aria-label="今日标记">
        <p>今日高亮和选择当前是两个独立功能。</p>
        <CSpace wrap>
          <CCheckbox checked={showCurrent} onValueChange={(next) => setShowCurrent(next === true)}>今日高亮</CCheckbox>
          <CCheckbox checked={showNow} onValueChange={(next) => setShowNow(next === true)}>选择当前按钮</CCheckbox>
        </CSpace>
        <CDatePicker
          value={selected}
          defaultPickerValue={today}
          valueFormat="Date"
          showCurrent={showCurrent}
          showNowButton={showNow}
          disableConfirm={false}
          onValueChange={(value) => {
            if (value instanceof globalThis.Date) setSelected(value);
          }}
        />
        <p>确认后选中：<output aria-label="已保存日期">{selected.toLocaleDateString("zh-CN")}</output></p>
      </section>
      <section aria-label="范围草稿">
        <CCheckbox checked={exchangeTime} onValueChange={(next) => setExchangeTime(next === true)}>
          日期反序时连同时间交换
        </CCheckbox>
        <p>先选较晚日期，再选较早日期，对比起止时间。</p>
        <CDateRangePicker
          value={saved}
          showTime
          rangeGrouping="part"
          exchangeTime={exchangeTime}
          format="YYYY-MM-DD HH:mm"
          valueFormat="YYYY-MM-DD HH:mm"
          disableConfirm={false}
          onSelect={(value) => {
            if (Array.isArray(value)) setDraft(value.map((part) => String(part ?? "—")));
          }}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setSaved(value);
          }}
        />
        <p>草稿：<output aria-label="日期范围草稿">{draft.join(" – ")}</output></p>
        <p>确认后范围：<output aria-label="已保存日期范围">{saved.join(" – ")}</output></p>
      </section>
    </CSpace>
  );
}
