import { useEffect } from "react";
import {
  useTableColumnManager,
  type ColumnDefinition,
  type ColumnDefinitionSource,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const defaultColumns: ManagedTableColumn[] = [
  { dataIndex: "id", title: "ID", width: 100, fixed: "left", manager: { required: true } },
  { dataIndex: "name", title: "Name", minWidth: 180 },
];

const remoteFields: Array<ColumnDefinition & { group?: string }> = [
  { dataIndex: "id", title: "ID", group: "Basic information" },
  { dataIndex: "name", title: "Name", group: "Basic information" },
  { dataIndex: "owner", title: "Owner", group: "Basic information" },
  { dataIndex: "remoteConfig1", title: "Remote configuration 1", group: "Remote configuration" },
  { dataIndex: "remoteConfig2", title: "Remote configuration 2", group: "Remote configuration" },
  { dataIndex: "remoteStatus", title: "Remote state", group: "Remote configuration" },
];

const wait = (duration: number) => new Promise(resolve => setTimeout(resolve, duration));

const groupDefinitions = (items: typeof remoteFields) =>
  [...new Set(items.map(item => item.group ?? "Other"))].map(group => ({
    key: group,
    title: group,
    children: items
      .filter(item => (item.group ?? "Other") === group)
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
    name: "Remote field example",
    owner: "Alex Zhang",
    remoteConfig1: "Configuration A",
    remoteConfig2: "Configuration B",
    remoteStatus: "Synced",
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
        Dialog column candidates come from <code>columnSource.search</code> remote search. When a cached column is
        missing locally, <code>columnSource.resolve</code> resolves saved values in bulk. The remote API returns only
        dataIndex, title and group information.
      </CAlert>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <CButton status="secondary" size="sm" onClick={manager.open}>
          Remote column management
        </CButton>
        <CLink onClick={manager.resetToDefault}>Restore default local columns</CLink>
      </div>

      <CTable columns={manager.columns} data={data} pagination={false} size="xs" />
      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} />
    </CSpace>
  );
}
