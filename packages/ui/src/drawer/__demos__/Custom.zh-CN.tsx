import { useState } from "react";

export default function Custom() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<(string | number | boolean)[]>([]);
  return (
    <>
      <CCheckboxGroup
        value={hidden}
        onValueChange={value => setHidden(value ?? [])}
        options={["隐藏标题栏", "隐藏底部", "隐藏取消按钮"]}
      />
      <div style={{ marginTop: 20 }}>
        <CButton status="primary" onClick={() => setOpen(true)}>打开抽屉</CButton>
      </div>
      <CDrawer
        open={open}
        onOpenChange={setOpen}
        title="标题"
        width={340}
        unmountOnClose
        header={hidden.includes("隐藏标题栏") ? false : <span>标题栏与标题</span>}
        footer={!hidden.includes("隐藏底部")}
        cancelButton={!hidden.includes("隐藏取消按钮")}
      >
        <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
      </CDrawer>
    </>
  );
}
