import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface TextAlignRow {
  class: string;
  effective: string;
}

const columns: TableColumnData[] = [
  {
    title: "Class",
    dataIndex: "class",
    render: ({ record }) => (
      <div
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigator.clipboard
            ?.writeText(String(record.class))
            .then(() => Message.success("copy success"))
            .catch(() => Message.error("copy fail"));
        }}
      >
        {String(record.class)}
      </div>
    ),
  },
  {
    title: "Effective CSS",
    dataIndex: "effective",
    render: ({ record }) => <div className={String(record.class)}>{String(record.effective)}</div>,
  },
];

const data: TextAlignRow[] = [
  {
    class: "c-text-left",
    effective: "text-align: left !important;",
  },
  {
    class: "c-text-center",
    effective: "text-align: center !important;",
  },
  {
    class: "c-text-right",
    effective: "text-align: right !important;",
  },
  {
    class: "c-text-justify",
    effective: "text-align: justify !important;",
  },
];

export default function StyleTypographyAlignDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
