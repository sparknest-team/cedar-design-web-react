import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonRepeatSelection() {
  const [lastAction, setLastAction] = useState("");
  const handleSelect = (value: unknown, option: { label?: unknown }) => {
    setLastAction(String(value));
    Message.info(String(option.label));
  };

  return (
    <CSpace direction="column" align="flex-start">
      <CSplitButton
        placement="bottom-start"
        offsetY={8}
        popupMaxHeight={160}
        hideOnSelect={false}
        onClick={() => setLastAction("publish")}
        onSelect={handleSelect}
        content={
          <>
            <CMenuOption label="保存草稿" value="draft" />
            <CMenuOption label="保存并发布" value="publish" />
            <CMenuOption label="暂无权限" value="restricted" disabled />
          </>
        }
      >
        选择操作
      </CSplitButton>
      <span aria-live="polite">最近操作: {lastAction || "暂无操作"}</span>
      <span>选择后菜单保持展开，可连续选择；点击外部关闭。</span>
    </CSpace>
  );
}
