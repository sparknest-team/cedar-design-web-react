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
  { id: "CL-01", name: "虹桥 T2 液冷超充集群", zone: "华东 · 上海", powerKw: 720, load: 84, active: true },
  { id: "CL-02", name: "滨江园区光储充微网", zone: "华东 · 杭州", powerKw: 480, load: 62, active: true },
  { id: "CL-03", name: "南山科技园换电阵列", zone: "华南 · 深圳", powerKw: 600, load: 0, active: false },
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
    Message.success(`${id} 已${next ? "恢复并网投运" : "切入待机维护"}`);
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="超充与微网资源卡片"
        subtitle="以卡片视图直观监控集群实时功率、负载水位与并网开关"
        extra={
          <CSpace wrap>
            <CSearch
              aria-label="搜索资源卡片"
              value={keyword}
              placeholder="搜索集群名称"
              clearable
              onValueChange={(val) => setKeyword(val ?? "")}
            />
            <CRadioGroup
              aria-label="集群状态过滤"
              variant="enclosed"
              value={statusFilter}
              options={[
                { label: "全部", value: "all" },
                { label: "并网中", value: "active" },
                { label: "待机", value: "paused" },
              ]}
              onValueChange={(val) => setStatusFilter(val as typeof statusFilter)}
            />
          </CSpace>
        }
      />

      {visible.length === 0 ? (
        <CEmpty description="未找到匹配的集群卡片">
          <CButton size="sm" variant="outline" onClick={() => { setKeyword(""); setStatusFilter("all"); }}>
            重置过滤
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
                    {item.active ? "并网投运" : "待机维护"}
                  </CTag>
                }
                footer={
                  <CSpace align="center">
                    {detailHref && (
                      <CLink data-docs-link href={detailHref(item.id)} status="primary">
                        档案页
                      </CLink>
                    )}
                    <CButton size="sm" variant="outline" onClick={() => setInspecting(item)}>
                      遥测快照
                    </CButton>
                  </CSpace>
                }
              >
                <CSpace direction="column" block size="sm">
                  <CSpace align="center" style={{ justifyContent: "space-between", width: "100%" }}>
                    <span>额定总功率：{item.powerKw} kW</span>
                    <CSwitch
                      aria-label={`切换 ${item.name}`}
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
        title={inspecting ? `遥测快照 · ${inspecting.name}` : "遥测快照"}
        width={400}
        footer={false}
        onOpenChange={(open) => !open && setInspecting(null)}
      >
        {inspecting && (
          <CDescriptions
            column={1}
            bordered
            data={[
              { label: "集群编号", value: inspecting.id },
              { label: "所属区域", value: inspecting.zone },
              { label: "额定功率", value: `${inspecting.powerKw} kW` },
              { label: "当前负载率", value: `${inspecting.load}%` },
              { label: "网关状态", value: inspecting.active ? "MQTT 在线 (延迟 18ms)" : "维护静默" },
            ]}
          />
        )}
      </CDrawer>
    </CSpace>
  );
}
