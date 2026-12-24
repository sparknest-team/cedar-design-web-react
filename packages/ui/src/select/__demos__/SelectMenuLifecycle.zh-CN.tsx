import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
const options = Array.from(
  { length: 200 },
  (_, index) => "Item " + (index + 1),
);
export default function SelectMenuLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<DemoSelectValue>("Item 101");
  return (
    <div>
      <CButton onClick={() => setOpen((previous) => !previous)}>
        打开 / 关闭
      </CButton>
      <CButton onClick={() => setActive((previous) => !previous)}>
        激活 / 停用
      </CButton>
      <p>
        打开菜单后使用方向键导航，再关闭或停用；旧的滚动调度不会重放。
      </p>
      <div hidden={!active} style={{ display: active ? "contents" : "none" }}>
        <CSelect
          value={value}
          onValueChange={setValue}
          open={active && open}
          onOpenChange={(next) => {
            if (active) setOpen(next);
          }}
          options={options}
          style={{ width: 240 }}
          aria-label="选择条目"
        />
      </div>
    </div>
  );
}
