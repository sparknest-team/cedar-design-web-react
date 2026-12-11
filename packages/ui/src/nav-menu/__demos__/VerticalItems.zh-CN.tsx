import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const projects: NavMenuOption[] = [
  { key: "website", label: "官网改版" },
  { key: "dashboard", label: "数据平台" },
  { key: "archived", label: "已归档项目", disabled: true },
];

export default function VerticalItems() {
  const [section, setSection] = useState<NavMenuKey | null>("overview");
  const [project, setProject] = useState<NavMenuKey | null>(null);
  const [keyword, setKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const projectLabel = String(projects.find((item) => item.key === project)?.label ?? "未选择");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <CNavMenu
        aria-label="纵向工作台导航"
        activeItem={section}
        onActiveItemChange={setSection}
        mode="vertical"
        style={{ width: 200, maxWidth: "100%", flex: "none" }}
      >
        <CNavMenuItem label="工作概览" name="overview" />
        <CNavMenuItem label="我的任务" name="tasks" />
        <CNavMenuItem
          value={project}
          onValueChange={setProject}
          label="选择项目"
          options={projects}
          optionsMode="vertical"
          placement="right-start"
        />
        <CNavMenuItem
          label="高级筛选"
          highlight={Boolean(appliedKeyword)}
          popupLayout="full-height"
          placement="right-start"
          popupStyle={{ width: "min(360px, 100vw)" }}
          content={({ close }) => (
            <CSpace direction="column" style={{ width: "100%", height: "100%" }}>
              <h3>任务筛选</h3>
              <p>应用后高亮入口，保留“高级筛选”标题。</p>
              <CInput
                value={keyword}
                onValueChange={(next) => setKeyword(next ?? "")}
                placeholder="输入任务关键词"
                aria-label="任务关键词"
              />
              <CSpace>
                <CButton
                  onClick={() => {
                    setAppliedKeyword(keyword.trim());
                    close();
                  }}
                >
                  应用
                </CButton>
                <CButton
                  onClick={() => {
                    setKeyword("");
                    setAppliedKeyword("");
                    close();
                  }}
                >
                  重置
                </CButton>
                <CButton onClick={close}>关闭</CButton>
              </CSpace>
            </CSpace>
          )}
        />
      </CNavMenu>
      <div aria-live="polite">
        <h3>{section === "overview" ? "工作概览" : "我的任务"}</h3>
        <p>当前项目：{projectLabel}</p>
        <p>关键词：{appliedKeyword || "不限"}</p>
        <p>页面入口互斥选中，项目和高级筛选独立控制。</p>
      </div>
    </div>
  );
}
