import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const projects: NavMenuOption[] = [
  { key: "website", label: "Website redesign" },
  { key: "dashboard", label: "Data platform" },
  { key: "archived", label: "Archived projects", disabled: true },
];

export default function VerticalItems() {
  const [section, setSection] = useState<NavMenuKey | null>("overview");
  const [project, setProject] = useState<NavMenuKey | null>(null);
  const [keyword, setKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const projectLabel = String(projects.find((item) => item.key === project)?.label ?? "Not selected");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <CNavMenu
        aria-label="Vertical workspace navigation"
        activeItem={section}
        onActiveItemChange={setSection}
        mode="vertical"
        style={{ width: 200, maxWidth: "100%", flex: "none" }}
      >
        <CNavMenuItem label="Work overview" name="overview" />
        <CNavMenuItem label="My tasks" name="tasks" />
        <CNavMenuItem
          value={project}
          onValueChange={setProject}
          label="Select project"
          options={projects}
          optionsMode="vertical"
          placement="right-start"
        />
        <CNavMenuItem
          label="Advanced filters"
          highlight={Boolean(appliedKeyword)}
          popupLayout="full-height"
          placement="right-start"
          popupStyle={{ width: "min(360px, 100vw)" }}
          content={({ close }) => (
            <CSpace direction="column" style={{ width: "100%", height: "100%" }}>
              <h3>Task filters</h3>
              <p>Highlight the trigger after applying and keep the Advanced filters title.</p>
              <CInput
                value={keyword}
                onValueChange={(next) => setKeyword(next ?? "")}
                placeholder="Enter task keyword"
                aria-label="Task keyword"
              />
              <CSpace>
                <CButton
                  onClick={() => {
                    setAppliedKeyword(keyword.trim());
                    close();
                  }}
                >
                  Apply
                </CButton>
                <CButton
                  onClick={() => {
                    setKeyword("");
                    setAppliedKeyword("");
                    close();
                  }}
                >
                  Reset
                </CButton>
                <CButton onClick={close}>Close</CButton>
              </CSpace>
            </CSpace>
          )}
        />
      </CNavMenu>
      <div aria-live="polite">
        <h3>{section === "overview" ? "Work overview" : "My tasks"}</h3>
        <p>Current project: {projectLabel}</p>
        <p>Keyword: {appliedKeyword || "Any"}</p>
        <p>Page triggers share a selection. Projects and advanced filters are controlled independently.</p>
      </div>
    </div>
  );
}
