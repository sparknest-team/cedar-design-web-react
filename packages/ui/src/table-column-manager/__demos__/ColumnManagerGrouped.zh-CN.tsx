import { useEffect, useRef, useState } from "react";
import {
  useTableColumnManager,
  type ColumnDefinitions,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const STORAGE_KEY = "cedar-demo:table-column-manager:with-table-header-menu";

const priorityColor = (value: string) => {
  if (value === "P0") return "red";
  if (value === "P1") return "orange";
  return "gray";
};

const statusColor = (value: string) => {
  if (value === "进行中") return "blue";
  if (value === "已完成") return "green";
  if (value === "已阻塞") return "red";
  return "gray";
};

const defaultColumns: ManagedTableColumn[] = [
  {
    title: "基本信息",
    children: [
      {
        dataIndex: "priority",
        title: "优先级",
        manager: { required: true },
        fixed: "left",
        width: 120,
        render: ({ record }) => (
          <CTag color={priorityColor(String(record.priority))} size="sm">
            {String(record.priority)}
          </CTag>
        ),
      },
      {
        dataIndex: "name",
        title: "名称",
        minWidth: 200,
      },
      {
        dataIndex: "bizLine",
        title: "业务线",
        width: 120,
      },
    ],
  },
  {
    title: "人员与状态",
    children: [
      {
        dataIndex: "owner",
        title: "负责人",
        width: 100,
      },
      {
        dataIndex: "updatedAt",
        title: "更新时间",
        minWidth: 140,
      },
      {
        dataIndex: "status",
        title: "状态",
        fixed: "right",
        width: 120,
        render: ({ record }) => (
          <CTag color={statusColor(String(record.status))} size="sm">
            {String(record.status)}
          </CTag>
        ),
      },
    ],
  },
];

const columnDefinitions: ColumnDefinitions = [
  {
    key: "base",
    title: "基本信息",
    children: [
      {
        dataIndex: "priority",
        title: "优先级",
        tip: "必选规则来自 defaultColumns",
      },
      { dataIndex: "name", title: "名称" },
      { dataIndex: "bizLine", title: "业务线" },
      {
        dataIndex: "description",
        title: "任务描述",
        tip: "候选的新列，通过 createColumn 设置特殊宽度",
      },
    ],
  },
  {
    key: "people",
    title: "人员与状态",
    children: [
      { dataIndex: "owner", title: "负责人" },
      { dataIndex: "updatedAt", title: "更新时间" },
      { dataIndex: "status", title: "状态" },
      { dataIndex: "deadline", title: "截止时间" },
    ],
  },
];

const data = [
  {
    key: "A",
    priority: "P0",
    name: "任务 A",
    bizLine: "交易",
    description: "修复支付链路并补充异常监控",
    owner: "张三",
    updatedAt: "2026-07-21 10:30",
    status: "进行中",
    deadline: "2026-08-10",
  },
  {
    key: "B",
    priority: "P1",
    name: "任务 B",
    bizLine: "物流",
    description: "优化仓配系统的库存同步效率",
    owner: "李四",
    updatedAt: "2026-07-22 14:00",
    status: "已完成",
    deadline: "2026-08-05",
  },
  {
    key: "C",
    priority: "P0",
    name: "任务 C",
    bizLine: "交易",
    description: "排查高峰期订单重复提交问题",
    owner: "王五",
    updatedAt: "2026-07-25 09:15",
    status: "已阻塞",
    deadline: "2026-08-12",
  },
];

export default function ColumnManagerGrouped() {
  const [fit, setFit] = useState(true);
  const [tableLayout, setTableLayout] = useState<"fixed" | "auto">("fixed");
  const storageReady = useRef(false);

  const manager = useTableColumnManager({
    defaultColumns,
    columnDefinitions,
    columnDefaults: { width: 140, ellipsis: true },
    createColumn: definition =>
      definition.dataIndex === "description"
        ? {
            dataIndex: definition.dataIndex,
            title: definition.title,
            minWidth: 240,
            width: undefined,
          }
        : { dataIndex: definition.dataIndex, title: definition.title },
  });

  const { restore, state } = manager;

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw && active) await restore(JSON.parse(raw));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      } finally {
        if (active) storageReady.current = true;
      }
    })();
    return () => {
      active = false;
    };
  }, [restore]);

  useEffect(() => {
    if (!storageReady.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in preview environments.
    }
  }, [state]);

  const resetToDefault = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    manager.resetToDefault();
  };

  return (
    <CSpace direction="column" size="md">
      <CAlert status="info" showIcon={false}>
        分组列示例：左侧 <code>优先级</code> 冻结，右侧 <code>状态</code> 冻结；<code>名称</code>、
        <code>更新时间</code> 只设 <code>minWidth</code> 作为弹性列。<code>fit</code> 开启时剩余空间按最小宽度比例分给弹性列；
        <code>tableLayout=&quot;auto&quot;</code> 时列宽交给浏览器按内容分配，切换为 <code>fixed</code> 布局可拖拽调宽。
      </CAlert>

      <CSpace wrap size={16} align="center">
        <CButton status="secondary" size="sm" onClick={manager.open}>
          列管理
        </CButton>
        <CLink onClick={resetToDefault}>重置</CLink>
        <CSwitch
          value={fit}
          onValueChange={val => setFit(Boolean(val))}
          checkedText="fit"
          uncheckedText="fit"
          size="sm"
          aria-label="自适应列宽"
        />
        <CSwitch
          value={tableLayout === "fixed"}
          onValueChange={val => setTableLayout(val ? "fixed" : "auto")}
          checkedText="fixed"
          uncheckedText="auto"
          size="sm"
          aria-label="表格布局"
        />
        <span style={{ color: "var(--c-sys-color-content-tertiary)", marginLeft: 8 }}>
          当前 {manager.leafColumns.length} 列
        </span>
      </CSpace>

      <CSpace wrap size={8} align="center">
        {manager.leafColumns.map(col => (
          <CTag key={col.dataIndex} size="sm" color="gray">
            {col.title}
            {col.width ? ` · ${col.width}px` : ""}
            {col.fixed ? `（${col.fixed === "left" ? "左冻" : "右冻"}）` : ""}
          </CTag>
        ))}
      </CSpace>

      <CTable
        columns={manager.columns}
        extraColumn
        columnResizable
        data={data}
        pagination={false}
        bordered={{ cell: true, headerCell: true }}
        fit={fit}
        tableLayout={tableLayout}
        size="xs"
        onColumnResize={manager.handleColumnResize}
        renderExtraHeader={() => (
          <CButton variant="text" size="xs" aria-label="管理列" onClick={manager.open}>
            <CIconSettings />
          </CButton>
        )}
        renderActions={({ column, dataIndex }) => (
          <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)} />
        )}
      />

      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} />
    </CSpace>
  );
}
