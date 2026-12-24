import { useState } from "react";

export default function Advanced() {
  const [footerHiddenOpen, setFooterHiddenOpen] = useState(false);
  const [titleHiddenOpen, setTitleHiddenOpen] = useState(false);
  const [customBodyOpen, setCustomBodyOpen] = useState(false);
  const [unmountOpen, setUnmountOpen] = useState(false);

  return (
    <>
      <CSpace>
        <CButton onClick={() => setFooterHiddenOpen(true)}>隐藏底部</CButton>
        <CButton onClick={() => setTitleHiddenOpen(true)}>隐藏标题</CButton>
        <CButton onClick={() => setCustomBodyOpen(true)}>自定义正文</CButton>
        <CButton onClick={() => setUnmountOpen(true)}>关闭后卸载</CButton>
      </CSpace>
      <CDialog
        open={footerHiddenOpen}
        onOpenChange={setFooterHiddenOpen}
        footer={false}
        status="info"
        title="只读"
        message="这个对话框没有底部操作。"
      />
      <CDialog
        open={titleHiddenOpen}
        onOpenChange={setTitleHiddenOpen}
        hideTitle
        aria-label="没有可见标题的对话框"
        status="warning"
        message="隐藏可见标题时，使用 aria-label 提供名称。"
      />
      <CDialog
        open={customBodyOpen}
        onOpenChange={setCustomBodyOpen}
        status="info"
        title="自定义正文"
        message="正文支持自定义对齐、类名和内联样式。"
        messageAlign="center"
        bodyClass="dialog-demo__body--custom"
        bodyStyle={{
          padding: "16px 20px",
          background: "rgba(22, 93, 255, 0.08)",
          borderRadius: 8,
          fontWeight: 500,
        }}
      />
      <CDialog open={unmountOpen} onOpenChange={setUnmountOpen} unmountOnClose title="关闭后卸载">
        关闭动画结束后，内容会从 DOM 中移除。
      </CDialog>
    </>
  );
}
