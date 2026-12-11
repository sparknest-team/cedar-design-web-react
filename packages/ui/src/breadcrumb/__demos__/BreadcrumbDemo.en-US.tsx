import { useState } from "react";
const droplist = [
  { path: "/goods", label: "Goods" },
  { path: "/wallet", label: "Wallet" },
];
const routes = [
  { path: "/", label: "Home" },
  { path: "/channel", label: "Channel", children: droplist },
  { path: "/news", label: "News" },
];

export default function BreadcrumbDemo() {
  const [selectedPath, setSelectedPath] = useState("");
  return (
    <CSpace direction="column">
      <CBreadcrumb
        routes={routes}
        onClick={(event) => {
          event.preventDefault();
        }}
        onSelect={(route) => setSelectedPath(route.path)}
      />
      {selectedPath && <span>Selected: {selectedPath}</span>}
      <CBreadcrumb>
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item droplist={droplist}>{"Channel "}</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <CBreadcrumb>
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item
          dropdownContent={
            <>
              <CMenuOption>Option 1</CMenuOption>
              <CMenuOption>Option 2</CMenuOption>
              <CMenuOption>Option 3</CMenuOption>
            </>
          }
        >
          {"Channel "}
        </CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
    </CSpace>
  );
}
