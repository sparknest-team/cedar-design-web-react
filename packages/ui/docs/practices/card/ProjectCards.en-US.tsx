import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface GatewayCard {
  id: string;
  name: string;
  status: "Online" | "High Load" | "Upgrading";
  load: number;
  limitKw: number;
  starred: boolean;
  tags: string[];
}

const initialCards: GatewayCard[] = [
  {
    id: "GW-01",
    name: "Shanghai Jiading Integrated Gateway",
    status: "Online",
    load: 78,
    limitKw: 640,
    starred: true,
    tags: ["V2G", "Liquid-Cooled", "Gen-4 Hub", "Peak Shaving"],
  },
  {
    id: "GW-02",
    name: "Nanjing Hexi Microgrid Node",
    status: "Online",
    load: 52,
    limitKw: 480,
    starred: false,
    tags: ["PV-ESS-Charger", "VPP", "Auto Inspection"],
  },
  {
    id: "GW-03",
    name: "Guangzhou Airport Fast-Charge Cluster",
    status: "High Load",
    load: 93,
    limitKw: 720,
    starred: true,
    tags: ["Liquid-Cooled", "Priority Tier", "Dual Feed", "Video Linkage"],
  },
  {
    id: "GW-04",
    name: "Shenzhen Baoan Campus Edge Gateway",
    status: "Upgrading",
    load: 15,
    limitKw: 360,
    starred: false,
    tags: ["FOTA", "Edge Compute"],
  },
];

export default function ProjectCards({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [onlyStar, setOnlyStar] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCard, setActiveCard] = useState({ id: "", name: "", limitKw: 480 });
  const [cards, setCards] = useState<GatewayCard[]>(initialCards);

  const filtered = useMemo(
    () =>
      cards.filter((c) => {
        const kw = keyword.trim().toLowerCase();
        const hitKw = !kw || c.name.toLowerCase().includes(kw) || c.id.toLowerCase().includes(kw);
        const hitSt = statusFilter === "all" || c.status === statusFilter;
        const hitStar = !onlyStar || c.starred;
        return hitKw && hitSt && hitStar;
      }),
    [cards, keyword, statusFilter, onlyStar],
  );

  function openTune(item: GatewayCard) {
    setActiveCard({ id: item.id, name: item.name, limitKw: item.limitKw });
    setDrawerOpen(true);
  }

  function saveTune() {
    setCards((prev) => prev.map((c) => (c.id === activeCard.id ? { ...c, limitKw: activeCard.limitKw } : c)));
    setDrawerOpen(false);
    Message.success(`Updated ${activeCard.id} power cap to ${activeCard.limitKw} kW`);
  }

  function toggleStar(id: string) {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)));
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Edge Gateway Resources"
        subtitle="Browse real-time gateway load, protocol tags, and power limits via cards"
        showBack={false}
        extra={
          <CCheckbox checked={onlyStar} onValueChange={(v) => setOnlyStar(Boolean(v))}>
            Starred Only
          </CCheckbox>
        }
      />

      <CSpace wrap align="center">
        <CSearch
          aria-label="Search gateways"
          value={keyword}
          placeholder="Search gateway name or ID"
          style={{ width: 260 }}
          clearable
          onValueChange={(v) => setKeyword(v ?? "")}
        />
        <CRadioGroup
          aria-label="Gateway status filter"
          variant="enclosed"
          value={statusFilter}
          options={[
            { label: "All", value: "all" },
            { label: "Online", value: "Online" },
            { label: "High Load", value: "High Load" },
            { label: "Upgrading", value: "Upgrading" },
          ]}
          onValueChange={(v) => setStatusFilter(String(v))}
        />
      </CSpace>

      {!filtered.length ? (
        <CEmpty description="No matching gateway resources found" />
      ) : (
        <CGrid cols={{ xs: 1, md: 2 }} colGap={16} rowGap={16}>
          {filtered.map((item) => (
            <CGridItem key={item.id}>
              <CCard
                title={item.name}
                subtitle={item.id}
                titleAction={
                  <CTag color={item.status === "High Load" ? "red" : item.status === "Upgrading" ? "orange" : "green"}>
                    {item.status}
                  </CTag>
                }
                footer={
                  <CSpace>
                    {detailHref && (
                      <CLink data-docs-link href={detailHref(item.id)} status="primary">
                        Details
                      </CLink>
                    )}
                    <CButton size="sm" variant="outline" onClick={() => toggleStar(item.id)}>
                      {item.starred ? "Unstar" : "Star"}
                    </CButton>
                    <CButton size="sm" status="primary" variant="default" onClick={() => openTune(item)}>
                      Power Cap
                    </CButton>
                  </CSpace>
                }
              >
                <CSpace direction="column" block size="sm">
                  <CTypographyText status="secondary">
                    Live Load ({item.load}%) · Cap {item.limitKw} kW
                  </CTypographyText>
                  <CProgress percent={item.load} status={item.load > 85 ? "danger" : "primary"} />
                  <COverflowList>
                    {item.tags.map((tag) => (
                      <CTag key={tag} size="sm">
                        {tag}
                      </CTag>
                    ))}
                  </COverflowList>
                </CSpace>
              </CCard>
            </CGridItem>
          ))}
        </CGrid>
      )}

      <CDrawer
        open={drawerOpen}
        width={360}
        title={`Power Cap Tuning · ${activeCard.id}`}
        unmountOnClose
        onOpenChange={setDrawerOpen}
        onConfirm={saveTune}
      >
        <CForm layout="vertical">
          <CFormItem label="Gateway Name">
            <CInput aria-label="Gateway Name" value={activeCard.name} disabled />
          </CFormItem>
          <CFormItem label="Max Allowed Output Power (kW)">
            <CInputNumber
              aria-label="Max Allowed Output Power"
              value={activeCard.limitKw}
              min={100}
              max={1200}
              step={20}
              onValueChange={(v) => setActiveCard({ ...activeCard, limitKw: Number(v ?? 480) })}
            />
          </CFormItem>
        </CForm>
      </CDrawer>
    </CSpace>
  );
}
