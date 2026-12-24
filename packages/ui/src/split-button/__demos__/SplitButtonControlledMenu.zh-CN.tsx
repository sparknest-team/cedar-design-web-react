import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function SplitButtonControlledMenu() {
  const [open, setOpen] = useState(false);
  const publish = () => {
    Message.info("发布成功");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  return (
    <CSpace direction="column" align="flex-start">
      <CSpace wrap>
        <CButton
          onClick={(event) => {
            event.stopPropagation();
            setOpen(true);
          }}
        >
          展开菜单
        </CButton>
        <CButton
          onClick={(event) => {
            event.stopPropagation();
            setOpen(false);
          }}
        >
          关闭菜单
        </CButton>
      </CSpace>
      <CSplitButton
        open={open}
        onOpenChange={setOpen}
        onClick={publish}
        onSelect={handleSelect}
        content={
          <>
            <CMenuOption label="保存草稿" value="draft" />
            <CMenuOption label="保存并发布" value="publish" />
            <CMenuOption label="暂无权限" value="restricted" disabled />
          </>
        }
      >
        发布
      </CSplitButton>
      <span aria-live="polite">{open ? "已展开" : "已关闭"}</span>
    </CSpace>
  );
}
