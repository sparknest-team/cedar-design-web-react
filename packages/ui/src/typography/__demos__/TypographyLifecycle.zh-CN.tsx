import { Activity, useState } from "react";

export default function TypographyLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [copies, setCopies] = useState(0);

  return (
    <div>
      <CSpace wrap size={8}>
        <CButton onClick={() => setActive(value => !value)}>切换 Activity</CButton>
        <CButton onClick={() => setMounted(value => !value)}>卸载／挂载</CButton>
      </CSpace>
      <p>复制通知：{copies}。连续复制后等待 3 秒，或复制后隐藏再恢复。</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CTypography.Text
            copyable
            ellipsis={{ rows: 1, expandable: true }}
            onCopy={() => setCopies(value => value + 1)}
          >
            Typography 测量调度与复制反馈生命周期示例：重复复制只保留最新反馈，隐藏和卸载取消待处理工作。
          </CTypography.Text>
        </Activity>
      )}
    </div>
  );
}
