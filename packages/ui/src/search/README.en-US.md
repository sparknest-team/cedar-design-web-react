# Search

Read the submitted modelValue from the onSearch result. The example includes inline search and a saved keyword that opens for editing on a double click. Both update the result below.

```tsx
import { useState } from "react";

export default function TicketSearch() {
  const [submitted,setSubmitted] = useState("");
  return <section>
    <CSearch label="Search tickets" recentSearches={["Login failed"]} searchButton clearable
      onSearch={result => setSubmitted(result.modelValue ?? "")}/>
    <CSearch editMode="dblclick" label="Edit saved keyword" defaultValue="Password reset"
      buttonText="Search saved keyword" onSearch={result => setSubmitted(result.modelValue ?? "")}/>
    <output aria-label="Submitted keyword">{submitted}</output>
  </section>;
}
```

Use `SearchResolvedProps` for properties after defaults are applied, including the fields array and the search history limit.

Set `loading` while waiting for results to prevent another submission and close the search history. Users can still edit or clear the keyword. The next search uses the value accepted by the parent.

Hiding a search inside React’s `Activity` cancels pending submissions. When shown again, the field keeps its keyword and the history stays closed. Focus the input again to reopen it.

Use `buttonProps={{ htmlType: "submit", form: "results" }}` to submit the associated form. For a link, pass `component: "a"` and `href`. Calling `event.preventDefault()` in the button’s `onClick` cancels the default action and the search.

[API reference](API.en-US.md)
