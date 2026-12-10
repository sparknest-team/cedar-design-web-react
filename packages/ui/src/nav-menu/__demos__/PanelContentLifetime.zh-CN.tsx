import { useId, useRef, useState } from "react";
import type { NavMenuInstance, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "不限" },
  { key: "design", label: "设计资源" },
];

export default function PanelContentLifetime() {
  const switchId = useId();
  const menu = useRef<NavMenuInstance>(null);
  const [unmountOnClose, setUnmountOnClose] = useState(false);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace wrap>
        <label htmlFor={switchId}>关闭后卸载</label>
        <CSwitch
          id={switchId}
          value={unmountOnClose}
          onValueChange={(next) => setUnmountOnClose(Boolean(next))}
        />
        <CButton onClick={() => menu.current?.close()}>关闭当前面板</CButton>
      </CSpace>
      <CNavMenu ref={menu} aria-label="面板状态菜单" mode="horizontal">
        <CNavMenuItem
          label="草稿表单"
          unmountOnClose={unmountOnClose}
          content={({ close }) => (
            <CSpace direction="column" style={{ width: "100%" }}>
              <CInput
                defaultValue=""
                placeholder="输入后关闭，再打开查看草稿"
                aria-label="面板内部草稿"
              />
              <CButton onClick={close}>关闭并返回入口</CButton>
            </CSpace>
          )}
        />
        <CNavMenuItem label="分类" options={options} />
      </CNavMenu>
      <p style={{ margin: 0 }}>
        默认保留面板内部草稿；开启卸载后再次展开会重新创建。关闭面板不会提交或重置业务筛选值。
      </p>
    </CSpace>
  );
}
