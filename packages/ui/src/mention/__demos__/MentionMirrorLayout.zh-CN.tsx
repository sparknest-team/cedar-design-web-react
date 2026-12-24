import { useState } from "react";

export default function MentionMirrorLayout() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [searches, setSearches] = useState(0);
  const [value, setValue] = useState<string | null>("第一行\n第二行\n第三行\n@al");

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <CSpace wrap>
        <CButton htmlType="button" onClick={() => setActive((prev) => !prev)}>
          切换显示状态
        </CButton>
        <CButton htmlType="button" onClick={() => setMounted((prev) => !prev)}>
          卸载／挂载
        </CButton>
        <CButton htmlType="button" onClick={() => setDisabled((prev) => !prev)}>
          切换禁用
        </CButton>
      </CSpace>
      <p>
        搜索通知：{searches}。在文本域滚动后输入
        @al，隐藏再恢复显示后继续输入检查镜像定位。
      </p>
      {mounted && (
        <div style={{ display: active ? undefined : "none" }}>
          <CMention
            value={value}
            onValueChange={setValue}
            type="textarea"
            disabled={disabled}
            options={["alice", "alex"]}
            aria-label="多行镜像定位"
            onSearch={() => setSearches((count) => count + 1)}
          />
        </div>
      )}
    </CSpace>
  );
}
