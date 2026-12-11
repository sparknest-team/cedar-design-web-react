## Basic examples

### Project filters

Combine region, status, owner, keyword, and date range filters. Search to inspect the criteria or reset to clear them.

<demo src="./__demos__/FilterFormDemo.en-US.tsx"></demo>

### Above a table

Type an order number or customer name to update the rows immediately.

<demo src="./__demos__/OrderFiltersAboveTable.en-US.tsx"></demo>

### Inside a card

Choose a status and select Search to apply it. Reset clears the draft and shows every order.

<demo src="./__demos__/OrderFiltersInCard.en-US.tsx"></demo>

## Fields and content

### Registered field editors

Use a name from `fieldMap` to reuse an editor and its defaults. The keyword field overrides the registered placeholder.

<demo src="./__demos__/RegisteredFilterFields.en-US.tsx"></demo>

## Asynchronous data

### Load options

Load the categories and tags, then select filters and run the search. You can type a name while the options load.

<demo src="./__demos__/AsyncFilterOptions.en-US.tsx"></demo>

### Return to a cached filter form

Hide the filters, deliver the queued result, then show the filters again. The draft stays in place. Edit the visible field and press Enter to submit. This example uses React 19.2 Activity.

<demo src="./__demos__/CachedFilterForm.en-US.tsx"></demo>
