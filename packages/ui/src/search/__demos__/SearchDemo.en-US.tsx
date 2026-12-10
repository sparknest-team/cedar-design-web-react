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
