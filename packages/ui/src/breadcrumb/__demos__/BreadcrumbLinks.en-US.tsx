import { useState } from "react";

export default function BreadcrumbLinks() {
  const [lastAction, setLastAction] = useState("No action yet");
  function record(label: string) {
    setLastAction(`Selected ${label}`);
  }
  return (
    <CSpace direction="column">
      <div>Plain text: show path only</div>
      <CBreadcrumb>
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <div>Link: hover or focus for feedback</div>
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
      <div>Actions support Enter / Space</div>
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
