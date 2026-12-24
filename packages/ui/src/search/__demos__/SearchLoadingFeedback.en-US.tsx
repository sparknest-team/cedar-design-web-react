const inputStyle = { width: "360px", maxWidth: "100%" };

export default function SearchLoadingFeedback() {
  return (
    <CSpace direction="column">
      <CSearch style={inputStyle} placeholder="Loading" aria-label="Loading" loading />
      <CSearch
        style={inputStyle}
        placeholder="Button loading"
        aria-label="Button loading"
        searchButton
        loading
      />
      <CSearch
        style={inputStyle}
        defaultValue="Read-only content"
        aria-label="Read-only content"
        readOnly
      />
    </CSpace>
  );
}
