const inputStyle = { width: "360px", maxWidth: "100%" };

export default function SearchLoadingFeedback() {
  return (
    <CSpace direction="column">
      <CSearch style={inputStyle} placeholder="加载中" aria-label="加载中" loading />
      <CSearch
        style={inputStyle}
        placeholder="按钮加载中"
        aria-label="按钮加载中"
        searchButton
        loading
      />
      <CSearch
        style={inputStyle}
        defaultValue="只读内容"
        aria-label="只读内容"
        readOnly
      />
    </CSpace>
  );
}
