import { useEffect, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function Service() {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const timer of pending) clearTimeout(timer);
    };
  }, []);
  function update() {
    const dialog = CDialog.open({ title: "提交中", message: "正在处理请求……" });
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      dialog.update({ title: "已完成", message: "请求成功。" });
    }, 800);
    timers.current.add(timer);
  }
  async function awaitAction() {
    const action = await CDialog.open("选择一个操作以关闭对话框。");
    if (action) Message.info("对话框操作：" + action);
  }
  return (
    <CSpace>
      <CButton onClick={() => CDialog.open("这个对话框通过字符串消息打开。")}>基础用法</CButton>
      <CButton onClick={() => CDialog.open({ title: "全局方法", message: "这个对话框通过函数打开。" })}>打开</CButton>
      <CButton onClick={update}>打开并更新</CButton>
      <CButton onClick={awaitAction}>等待操作结果</CButton>
      <CButton
        onClick={() =>
          CDialog.open({
            title: "无底部按钮",
            message: "点击遮罩或按 Esc 关闭此对话框。",
            confirmButton: false,
            cancelButton: false,
          })
        }
      >
        隐藏底部按钮
      </CButton>
    </CSpace>
  );
}
