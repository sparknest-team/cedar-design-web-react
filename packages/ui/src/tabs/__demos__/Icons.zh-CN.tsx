export default function Icons() {
  return (
    <CTabs>
      <CTabs.TabsNavs aria-label="配送进度" prefix={<span>运单</span>} suffix={<span>示例记录</span>}>
        <CTabs.TabNav name="overview" title="概览" icon={<span aria-hidden="true">◉</span>} itemVertical />
        <CTabs.TabNav name="tracking" title="物流" icon={<span aria-hidden="true">➜</span>} itemVertical />
      </CTabs.TabsNavs>
      <CTabs.TabsItems>
        <CTabs.TabItem name="overview">订单已确认。</CTabs.TabItem>
        <CTabs.TabItem name="tracking">包裹已从仓库发出。</CTabs.TabItem>
      </CTabs.TabsItems>
    </CTabs>
  );
}
