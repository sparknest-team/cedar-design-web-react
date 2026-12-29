import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface ElevationRow {
  class: string;
  properties: string;
}

const columns: TableColumnData<ElevationRow>[] = [
  {
    title: "Class",
    dataIndex: "class",
    render: ({ record }) => (
      <div
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigator.clipboard
            ?.writeText(record.class)
            .then(() => Message.success("copy success"))
            .catch(() => Message.error("copy fail"));
        }}
      >
        {record.class}
      </div>
    ),
  },
  {
    title: "Properties",
    dataIndex: "properties",
  },
];

const data: ElevationRow[] = Array.from({ length: 25 }, (_, index) => ({
  class: `c-elevation--${index}`,
  properties: `Material elevation level ${index}`,
}));

export default function StyleElevationClassDemo() {
  return (
    <CSpace direction="column" block size="lg">
      <CTable rowKey="class" columns={columns} data={data} pagination={false} />
    </CSpace>
  );
}
