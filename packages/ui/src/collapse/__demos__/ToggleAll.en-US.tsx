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
          Toggle all
        </CButton>
        <CButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: "inverse",
              skipDisabled: true,
            })
          }
        >
          Toggle all (skip disabled)
        </CButton>
        <CButton
          onClick={() => collapseRef.current?.toggleAll({ expand: true })}
        >
          Expand all
        </CButton>
        <CButton
          onClick={() =>
            collapseRef.current?.toggleAll({ expand: true, skipDisabled: true })
          }
        >
          Expand all (skip disabled)
        </CButton>
        <CButton
          onClick={() => collapseRef.current?.toggleAll({ expand: false })}
        >
          Collapse all
        </CButton>
        <CButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: false,
              skipDisabled: true,
            })
          }
        >
          Collapse all (skip disabled)
        </CButton>
      </CSpace>
      <CCollapse
        ref={collapseRef}
        value={activeNames}
        onChange={setActiveNames}
      >
        <CCollapse.Item title="Panel 1" name="1">
          <div>Content 1</div>
        </CCollapse.Item>
        <CCollapse.Item title="Panel 2" name="2">
          <div>Content 2</div>
        </CCollapse.Item>
        <CCollapse.Item title="Panel 3" name="3" disabled>
          <div>Content 3</div>
        </CCollapse.Item>
        <CCollapse.Item title="Panel 4" name="4" disabled>
          <div>Content 4</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
