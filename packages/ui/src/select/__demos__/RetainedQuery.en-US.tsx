import { useState } from "react";

export default function RetainedQuery() {
  const [open, setOpen] = useState(false);
  const [retainInputValue, setRetainInputValue] = useState(true);

  return <section>
    <label>
      <input type="checkbox" checked={retainInputValue}
        onChange={event => setRetainInputValue(event.target.checked)}/>
      Keep the search term
    </label>
    <CSelect editMode="direct" aria-label="Search delivery stops" open={open} onOpenChange={setOpen}
      defaultValue="Harbor" filterable={{ retainInputValue }} options={["Harbor", "Pier", "Hill"]}/>
    <button type="button" onClick={() => setOpen(false)} disabled={!open}>Close the menu</button>
  </section>;
}
