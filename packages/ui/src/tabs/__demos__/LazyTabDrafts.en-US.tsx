export default function LazyTabDrafts() {
  return (
    <section aria-label="Lazy panels and drafts">
      <p>Use the arrow keys to move focus and Enter to activate. Enter text in both panels, return to Overview, and reopen the drafts.</p>
      <CTabs tabListAriaLabel="Lazy panels and drafts" lazyLoad activationMode="manual">
        <CTabPane name="overview" title="Overview">Choose a draft panel.</CTabPane>
        <CTabPane name="draft" title="Saved draft">
          <label>Dispatch note <input defaultValue="" /></label>
        </CTabPane>
        <CTabPane name="estimate" title="Temporary estimate" destroyOnHide>
          <label>Estimate note <input defaultValue="" /></label>
        </CTabPane>
      </CTabs>
    </section>
  );
}
