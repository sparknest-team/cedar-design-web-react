import { useEffect } from "react";
import {
  useTableColumnManager,
  type ColumnDefinition,
  type ColumnDefinitionSource,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const defaultColumns: ManagedTableColumn[] = [
  { dataIndex: "id", title: "编号", width: 100, fixed: "left", manager: { required: true } },
  { dataIndex: "name", title: "名称", minWidth: 180 },
];

const remoteFields: Array<ColumnDefinition & { group?: string }> = [
  { dataIndex: "id", title: "编号", group: "基础信息" },
  { dataIndex: "name", title: "名称", group: "基础信息" },
  { dataIndex: "owner", title: "负责人", group: "基础信息" },
  { dataIndex: "remoteConfig1", title: "远程配置 1", group: "远程配置" },
  { dataIndex: "remoteConfig2", title: "远程配置 2", group: "远程配置" },
  { dataIndex: "remoteStatus", title: "远程状态", group: "远程配置" },
];

const wait = (duration: number) => new Promise(resolve => setTimeout(resolve, duration));

const groupDefinitions = (items: typeof remoteFields) =>
  [...new Set(items.map(item => item.group ?? "其他"))].map(group => ({
    key: group,
    title: group,
    children: items
      .filter(item => (item.group ?? "其他") === group)
      .map(({ group: _group, ...definition }) => definition),
  }));

const columnSource: ColumnDefinitionSource = {
  async search({ keyword }) {
    await wait(300);
    const normalized = keyword.trim().toLowerCase();
    const matched = normalized
      ? remoteFields.filter(
          item =>
            item.title.toLowerCase().includes(normalized) || item.dataIndex.toLowerCase().includes(normalized),
        )
      : remoteFields;
    return { items: groupDefinitions(matched), total: matched.length };
  },
  async resolve(dataIndexes) {
    await wait(200);
    const keys = new Set(dataIndexes);
    return remoteFields.filter(item => keys.has(item.dataIndex)).map(({ group: _group, ...item }) => item);
  },
};

const data = [
  {
    key: "T-001",
    id: "T-001",
    name: "远程字段示例",
    owner: "张三",
    remoteConfig1: "配置 A",
    remoteConfig2: "配置 B",
    remoteStatus: "已同步",
  },
];

export default function ColumnManagerRemote() {
  const manager = useTableColumnManager({
    defaultColumns,
    columnSource,
    columnDefaults: { width: 140, ellipsis: true },
    createColumn: definition =>
      definition.dataIndex === "remoteStatus"
        ? { dataIndex: definition.dataIndex, title: definition.title, width: 110 }
        : { dataIndex: definition.dataIndex, title: definition.title },
  });

  const { restore } = manager;

  useEffect(() => {
    void restore({
      version: 2,
      items: [{ dataIndex: "id", fixed: "left" }, { dataIndex: "name" }, { dataIndex: "remoteConfig2" }],
    });
  }, [restore]);

  return (
    <CSpace direction="column" size="md">
      <CAlert status="info" showIcon={false}>
        弹窗候选列由 <code>columnSource.search</code> 远程搜索；恢复缓存遇到本地未知列时，通过{" "}
        <code>columnSource.resolve</code> 批量反显。远程接口只返回 dataIndex、title 和分组信息。
      </CAlert>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <CButton status="secondary" size="sm" onClick={manager.open}>
          远程管理列
        </CButton>
        <CLink onClick={manager.resetToDefault}>恢复本地默认列</CLink>
      </div>

      <CTable columns={manager.columns} data={data} pagination={false} size="xs" />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} />
    </CSpace>
  );
}
