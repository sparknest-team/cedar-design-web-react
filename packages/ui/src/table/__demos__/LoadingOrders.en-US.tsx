import { useId, useState } from "react";
const columns = [{ title: "Data mode", dataIndex: "name" }];
const data = [
  {
    key: "row",
    name: "Uses the same loading contract as structural table content",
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
        <CThead>
          <CTr>
            <CTh>Native slot</CTh>
            <CTh>Keep edits</CTh>
          </CTr>
        </CThead>
        <CTbody>
          <CTr>
            <CTd>Toggle loading without recreating rows.</CTd>
            <CTd>
              <CInput
                value={draft}
                onValueChange={(value) => setDraft(value ?? "")}
                editMode="direct"
                aria-label="Table draft"
              />
            </CTd>
          </CTr>
        </CTbody>
      </CTable>
      <small>
        Loading is controlled by application state. Type a draft and toggle
        loading to see it retained.
      </small>
    </CSpace>
  );
}
