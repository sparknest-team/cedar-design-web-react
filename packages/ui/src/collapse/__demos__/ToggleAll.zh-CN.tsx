import { useState, useRef } from "react";
import type {
  CollapseActiveNames,
  CollapseInstance,
} from "@cedar-design/ui-react/collapse";

export default function ToggleAll() {
  const [activeNames, setActiveNames] = useState<CollapseActiveNames>([
    "2",
    "4",
  ]);
  const collapseRef = useRef<CollapseInstance>(null);
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace wrap>
        <CButton
          onClick={() => collapseRef.current?.toggleAll({ expand: "inverse" })}
        >
          切换全部
        </CButton>
        <CButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: "inverse",
              skipDisabled: true,
            })
          }
        >
          切换全部（跳过禁用项）
        </CButton>
        <CButton
          onClick={() => collapseRef.current?.toggleAll({ expand: true })}
        >
          展开全部
        </CButton>
        <CButton
          onClick={() =>
            collapseRef.current?.toggleAll({ expand: true, skipDisabled: true })
          }
        >
          展开全部（跳过禁用项）
        </CButton>
        <CButton
          onClick={() => collapseRef.current?.toggleAll({ expand: false })}
        >
          收起全部
        </CButton>
        <CButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: false,
              skipDisabled: true,
            })
          }
        >
          收起全部（跳过禁用项）
        </CButton>
      </CSpace>
      <CCollapse
        ref={collapseRef}
        value={activeNames}
        onChange={setActiveNames}
      >
        <CCollapse.Item title="面板 1" name="1">
          <div>内容 1</div>
        </CCollapse.Item>
        <CCollapse.Item title="面板 2" name="2">
          <div>内容 2</div>
        </CCollapse.Item>
        <CCollapse.Item title="面板 3" name="3" disabled>
          <div>内容 3</div>
        </CCollapse.Item>
        <CCollapse.Item title="面板 4" name="4" disabled>
          <div>内容 4</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
