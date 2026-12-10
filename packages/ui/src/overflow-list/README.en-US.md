# OverflowList

Constrain the container width and give each item one measurable element with a unique key. Use `from` to collapse the start or end of the data sequence. RTL keeps the data sequence intact. Set the extra spacing between items with `margin` and the minimum visible count with `min`.

Use `renderOverflow({ number })` to customize the indicator. `onChange` reports changes to the hidden count. Hidden items may remount during measurement. Keep persistent form state in the parent.
