import { useState } from "react";

export default function BreadcrumbLinks() {
  const [lastAction, setLastAction] = useState("尚未操作");
  function record(label: string) {
    setLastAction(`已选择 ${label}`);
  }
  return (
    <CSpace direction="column">
      <div>纯文本：仅展示路径</div>
      <CBreadcrumb>
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <div>链接：悬停或聚焦查看反馈</div>
      <CBreadcrumb>
        <CBreadcrumb.Item
          href="#/home"
          onClick={(event) => {
            event.preventDefault();
            record("Home");
          }}
        >
          Home
        </CBreadcrumb.Item>
        <CBreadcrumb.Item
          href="#/channel"
          onClick={(event) => {
            event.preventDefault();
            record("Channel");
          }}
        >
          Channel
        </CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <div>点击操作：支持 Enter / 空格</div>
      <CBreadcrumb>
        <CBreadcrumb.Item
          onClick={() => {
            record("Home");
          }}
        >
          Home
        </CBreadcrumb.Item>
        <CBreadcrumb.Item
          onClick={() => {
            record("Channel");
          }}
        >
          Channel
        </CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <span role="status">{lastAction}</span>
    </CSpace>
  );
}
