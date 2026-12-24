import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface GatewayCard {
  id: string;
  name: string;
  status: "在线" | "高负载" | "升级中";
  load: number;
  limitKw: number;
  starred: boolean;
  tags: string[];
}

const initialCards: GatewayCard[] = [
  {
    id: "GW-01",
    name: "上海嘉定充换电综合网关",
    status: "在线",
    load: 78,
    limitKw: 640,
    starred: true,
    tags: ["V2G", "液冷超充", "四代站", "峰谷调度"],
  },
  {
    id: "GW-02",
    name: "南京河西储能微网节点",
    status: "在线",
    load: 52,
    limitKw: 480,
    starred: false,
    tags: ["光储充", "虚拟电厂", "自动巡检"],
  },
  {
    id: "GW-03",
    name: "广州白云机场快充集群",
    status: "高负载",
    load: 93,
    limitKw: 720,
    starred: true,
    tags: ["液冷超充", "重点保障", "双路供电", "视频联动"],
  },
  {
    id: "GW-04",
    name: "深圳宝安园区边缘网关",
    status: "升级中",
    load: 15,
    limitKw: 360,
    starred: false,
    tags: ["FOTA", "边缘计算"],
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
        const kw = keyword.trim();
        const hitKw = !kw || c.name.includes(kw) || c.id.includes(kw);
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
    Message.success(`已更新 ${activeCard.id} 功率上限为 ${activeCard.limitKw} kW`);
  }

  function toggleStar(id: string) {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)));
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="边缘网关资源库"
        subtitle="可视化卡片浏览设备实时负载、协议标签与功率调控"
        showBack={false}
        extra={
          <CCheckbox checked={onlyStar} onValueChange={(v) => setOnlyStar(Boolean(v))}>
            仅看重点关注
          </CCheckbox>
        }
      />

      <CSpace wrap align="center">
        <CSearch
          aria-label="搜索网关"
          value={keyword}
          placeholder="搜索网关名称或编号"
          style={{ width: 260 }}
          clearable
          onValueChange={(v) => setKeyword(v ?? "")}
        />
        <CRadioGroup
          aria-label="网关状态筛选"
          variant="enclosed"
          value={statusFilter}
          options={[
            { label: "全部", value: "all" },
            { label: "在线", value: "在线" },
            { label: "高负载", value: "高负载" },
            { label: "升级中", value: "升级中" },
          ]}
          onValueChange={(v) => setStatusFilter(String(v))}
        />
      </CSpace>

      {!filtered.length ? (
        <CEmpty description="未找到匹配的网关资源" />
      ) : (
        <CGrid cols={{ xs: 1, md: 2 }} colGap={16} rowGap={16}>
          {filtered.map((item) => (
            <CGridItem key={item.id}>
              <CCard
                title={item.name}
                subtitle={item.id}
                titleAction={
                  <CTag color={item.status === "高负载" ? "red" : item.status === "升级中" ? "orange" : "green"}>
                    {item.status}
                  </CTag>
                }
                footer={
                  <CSpace>
                    {detailHref && (
                      <CLink data-docs-link href={detailHref(item.id)} status="primary">
                        查看详情
                      </CLink>
                    )}
                    <CButton size="sm" variant="outline" onClick={() => toggleStar(item.id)}>
                      {item.starred ? "取消关注" : "重点关注"}
                    </CButton>
                    <CButton size="sm" status="primary" variant="default" onClick={() => openTune(item)}>
                      功率调控
                    </CButton>
                  </CSpace>
                }
              >
                <CSpace direction="column" block size="sm">
                  <CTypographyText status="secondary">
                    实时负载率 ({item.load}%) · 上限 {item.limitKw} kW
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
        title={`功率上限调控 · ${activeCard.id}`}
        unmountOnClose
        onOpenChange={setDrawerOpen}
        onConfirm={saveTune}
      >
        <CForm layout="vertical">
          <CFormItem label="网关名称">
            <CInput aria-label="网关名称" value={activeCard.name} disabled />
          </CFormItem>
          <CFormItem label="最大允许输出功率 (kW)">
            <CInputNumber
              aria-label="最大允许输出功率"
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
