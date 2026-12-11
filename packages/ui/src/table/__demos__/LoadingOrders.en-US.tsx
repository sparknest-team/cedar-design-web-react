import { useId, useState } from "react";
const columns = [{ title: "Data mode", dataIndex: "name" }];
const data = [
  {
    key: "row",
    name: "uses the same value as the native slot loading Contract",
  },
];
export default function LoadingOrders() {
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState("Editable draft");
  const labelId = useId();
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace>
        <CSwitch
          editMode="direct"
          aria-labelledby={labelId}
          value={loading}
          onValueChange={(value) => setLoading(value === true)}
        />
        <span id={labelId}>Manually control loading in both tables.</span>
      </CSpace>
      <CTable
        columns={columns}
        data={data}
        loading={loading}
        pagination={false}
      />
      <CTable loading={loading} pagination={false}>
        <thead>
          <tr>
            <th>Native slot</th>
            <th>Keep edits</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Toggle loading without recreating rows.</td>
            <td>
              <CInput
                value={draft}
                onValueChange={(value) => setDraft(value ?? "")}
                editMode="direct"
                aria-label="Table draft"
              />
            </td>
          </tr>
        </tbody>
      </CTable>
      <small>
        loading Loading is controlled by application state. Type a draft and
        toggle loading to see it retained.
      </small>
    </CSpace>
  );
}
