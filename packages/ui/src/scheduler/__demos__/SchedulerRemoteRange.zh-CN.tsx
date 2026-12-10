import { useCallback, useRef, useState } from "react";
import { useSchedulerDataSource, type SchedulerBeforeTransaction, type SchedulerRequestEvents } from "@cedar-design/ui-react/scheduler";
import { applySchedulerTransaction, cloneSchedulerEvent, isSchedulerEventInRange, schedulerDate, type SchedulerEvent, type SchedulerRange } from "@cedar-design/ui-react/scheduler/core";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

function initialEvents(): SchedulerEvent[] {
  return Array.from({ length: 90 }, (_, index) => ({
    id: `remote-${index}`,
    title: `远程计划 ${index + 1}`,
    start: new Date(2026, 7, 15 + index, 9),
    end: new Date(2026, 7, 15 + index, 10),
  }));
}

export default function SchedulerRemoteRange() {
  const server = useRef<{ events: SchedulerEvent[]; requests: number; fail: boolean; outOfOrder: boolean } | null>(null);
  if (server.current === null) server.current = { events: initialEvents(), requests: 0, fail: false, outOfOrder: false };
  const [requests, setRequests] = useState(0);
  const [date, setDate] = useState(() => schedulerDate("2026-09-09"));
  const [range, setRange] = useState<SchedulerRange>();
  const [fail, setFail] = useState(false);
  const [outOfOrder, setOutOfOrder] = useState(false);
  const [status, setStatus] = useState("编辑日程会保存到模拟服务端");
  const requestEvents = useCallback<SchedulerRequestEvents>(async query => {
    const backend = server.current!;
    const sequence = ++backend.requests;
    setRequests(sequence);
    const { fail, outOfOrder } = backend;
    const result = backend.events.filter(event => isSchedulerEventInRange(event, query)).map(cloneSchedulerEvent);
    await new Promise<void>((resolve, reject) => {
      const abort = () => {
        clearTimeout(timer);
        reject(new Error("Aborted"));
      };
      const delay = outOfOrder ? (sequence % 2 ? 1800 : 200) : 450;
      const timer = setTimeout(() => {
        query.signal.removeEventListener("abort", abort);
        resolve();
      }, delay);
      if (!outOfOrder) query.signal.addEventListener("abort", abort, { once: true });
    });
    if (fail) throw new Error("模拟接口失败");
    return result;
  }, []);
  const { events, loading, error, refresh, setEvents } = useSchedulerDataSource({ range, requestEvents });
  const persist: SchedulerBeforeTransaction = ({ changes }) => {
    const backend = server.current!;
    backend.events = applySchedulerTransaction(backend.events, changes);
    setStatus(`已保存 ${changes.length} 项变更；查询缓存随更新失效`);
  };
  function jump(offset: number) {
    setDate(previous => {
      const next = new Date(previous);
      next.setDate(next.getDate() + offset);
      return next;
    });
  }
  return <CConfigProvider locale={cedarZhCN}>
    <CSpace direction="column" block>
      <CAlert>翻页按可见范围请求；返回已访问日期命中 30 秒缓存。可模拟失败后重试，也可连续切换日期，验证慢响应不会覆盖最新页面。</CAlert>
      <CSpace wrap>
        <CButton onClick={() => void refresh()}>刷新 / 重试</CButton>
        <CButton onClick={() => jump(1)}>下一天</CButton>
        <CButton onClick={() => jump(-1)}>上一天</CButton>
        <CCheckbox checked={fail} onValueChange={value => { const next = value === true; server.current!.fail = next; setFail(next); }}>模拟加载失败</CCheckbox>
        <CCheckbox checked={outOfOrder} onValueChange={value => { const next = value === true; server.current!.outOfOrder = next; setOutOfOrder(next); }}>模拟乱序响应</CCheckbox>
      </CSpace>
      <CSpace wrap>
        <CTag>请求 {requests} 次</CTag>
        <CTag>{loading ? "加载中" : error ? "加载失败，请重试" : `已加载 ${events.length} 项`}</CTag>
        <CTag>{status}</CTag>
      </CSpace>
      <CScheduler value={events} onValueChange={setEvents} date={date} onDateChange={setDate}
        defaultMode="day" readOnly={loading || !!error} beforeTransaction={persist} onRangeChange={setRange} />
    </CSpace>
  </CConfigProvider>;
}
