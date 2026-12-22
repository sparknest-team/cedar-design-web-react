import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface ClusterCard {
  id: string;
  name: string;
  zone: string;
  powerKw: number;
  load: number;
  active: boolean;
}

const initialClusters: ClusterCard[] = [
  { id: "CL-01", name: "Hongqiao T2 Liquid-Cooled Cluster", zone: "East · Shanghai", powerKw: 720, load: 84, active: true },
  { id: "CL-02", name: "Binjiang Solar-Storage Microgrid", zone: "East · Hangzhou", powerKw: 480, load: 62, active: true },
  { id: "CL-03", name: "Nanshan Robotic Swap Array", zone: "South · Shenzhen", powerKw: 600, load: 0, active: false },
];

export default function ProjectCards({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [clusters, setClusters] = useState(initialClusters);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "paused">("all");
  const [inspecting, setInspecting] = useState<ClusterCard | null>(null);

  const visible = useMemo(
    () =>
      clusters.filter((item) => {
        if (keyword.trim() && !item.name.toLowerCase().includes(keyword.trim().toLowerCase())) return false;
        if (statusFilter === "active" && !item.active) return false;
        if (statusFilter === "paused" && item.active) return false;
        return true;
      }),
    [clusters, keyword, statusFilter],
  );

  function toggleCluster(id: string, next: boolean) {
    setClusters((prev) =>
      prev.map((item) => (item.id === id ? { ...item, active: next, load: next ? 58 : 0 } : item)),
    );
    Message.success(`${id} ${next ? "connected to grid" : "switched to standby"}`);
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Supercharge & Microgrid Resource Cards"
        subtitle="Monitor cluster power capacity, live load, and grid-dispatch toggles"
        extra={
          <CSpace wrap>
            <CSearch
              aria-label="Search resource cards"
              value={keyword}
              placeholder="Search cluster name"
              clearable
              onValueChange={(val) => setKeyword(val ?? "")}
            />
            <CRadioGroup
              aria-label="Cluster status filter"
              variant="enclosed"
              value={statusFilter}
              options={[
                { label: "All", value: "all" },
                { label: "Active", value: "active" },
                { label: "Standby", value: "paused" },
              ]}
              onValueChange={(val) => setStatusFilter(val as typeof statusFilter)}
            />
          </CSpace>
        }
      />

      {visible.length === 0 ? (
        <CEmpty description="No matching resource cards">
          <CButton size="sm" variant="outline" onClick={() => { setKeyword(""); setStatusFilter("all"); }}>
            Reset Filters
          </CButton>
        </CEmpty>
      ) : (
        <CGrid cols={{ xs: 1, md: 2, xl: 3 }} colGap={16} rowGap={16}>
          {visible.map((item) => (
            <CGridItem key={item.id}>
              <CCard
                hoverable
                title={item.name}
                subtitle={`${item.id} · ${item.zone}`}
                titleAction={
                  <CTag color={item.active ? "green" : "gray"}>
                    {item.active ? "Active" : "Standby"}
                  </CTag>
                }
                footer={
                  <CSpace align="center">
                    {detailHref && (
                      <CLink data-docs-link href={detailHref(item.id)} status="primary">
                        Archive
                      </CLink>
                    )}
                    <CButton size="sm" variant="outline" onClick={() => setInspecting(item)}>
                      Telemetry
                    </CButton>
                  </CSpace>
                }
              >
                <CSpace direction="column" block size="sm">
                  <CSpace align="center" style={{ justifyContent: "space-between", width: "100%" }}>
                    <span>Rated Capacity: {item.powerKw} kW</span>
                    <CSwitch
                      aria-label={`Toggle ${item.name}`}
                      value={item.active}
                      onValueChange={(checked) => toggleCluster(item.id, Boolean(checked))}
                    />
                  </CSpace>
                  <CProgress percent={item.load} status={item.load > 80 ? "warning" : "primary"} />
                </CSpace>
              </CCard>
            </CGridItem>
          ))}
        </CGrid>
      )}

      <CDrawer
        open={!!inspecting}
        title={inspecting ? `Telemetry Snapshot · ${inspecting.name}` : "Telemetry Snapshot"}
        width={400}
        footer={false}
        onOpenChange={(open) => !open && setInspecting(null)}
      >
        {inspecting && (
          <CDescriptions
            column={1}
            bordered
            data={[
              { label: "Cluster ID", value: inspecting.id },
              { label: "Zone", value: inspecting.zone },
              { label: "Rated Power", value: `${inspecting.powerKw} kW` },
              { label: "Current Load", value: `${inspecting.load}%` },
              { label: "Gateway Health", value: inspecting.active ? "MQTT Connected (18ms)" : "Standby Muted" },
            ]}
          />
        )}
      </CDrawer>
    </CSpace>
  );
}
