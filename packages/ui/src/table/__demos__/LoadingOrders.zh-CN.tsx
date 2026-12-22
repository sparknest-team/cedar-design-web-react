import { useId, useState } from "react";
const columns = [{ title: "数据模式", dataIndex: "name" }];
const data = [{ key: "row", name: "与原生插槽使用相同的 loading 合同" }];
export default function LoadingOrders() {
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState("可编辑草稿");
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
        <span id={labelId}>手动控制两种表格的加载状态</span>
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
            <CTh>原生插槽</CTh>
            <CTh>保留编辑内容</CTh>
          </CTr>
        </CThead>
        <CTbody>
          <CTr>
            <CTd>切换加载不会重建行</CTd>
            <CTd>
              <CInput
                value={draft}
                onValueChange={(value) => setDraft(value ?? "")}
                editMode="direct"
                aria-label="表格草稿"
              />
            </CTd>
          </CTr>
        </CTbody>
      </CTable>
      <small>
        loading 仅由业务状态控制。输入草稿后切换加载，内容继续保留。
      </small>
    </CSpace>
  );
}
