export default function LazyTabDrafts() {
  return (
    <section aria-label="懒加载与草稿">
      <p>方向键移动焦点，按 Enter 激活。在两个面板输入文字后切回总览，比较再次打开时的草稿。</p>
      <CTabs tabListAriaLabel="懒加载与草稿" lazyLoad activationMode="manual">
        <CTabPane name="overview" title="总览">请选择一个草稿面板。</CTabPane>
        <CTabPane name="draft" title="保留草稿">
          <label>发货备注 <input defaultValue="" /></label>
        </CTabPane>
        <CTabPane name="estimate" title="临时估算" destroyOnHide>
          <label>临时估算备注 <input defaultValue="" /></label>
        </CTabPane>
      </CTabs>
    </section>
  );
}
