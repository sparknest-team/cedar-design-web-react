type VerticalOptionKey = "ArrowUp" | "ArrowDown" | "Home" | "End";

export function findVerticalTimeOption(list: HTMLElement, current: HTMLElement, key: VerticalOptionKey) {
  const options = Array.from(list.querySelectorAll<HTMLElement>("[role=option]"));
  const currentIndex = options.indexOf(current);
  if (currentIndex < 0) return;

  const backwards = key === "ArrowUp" || key === "End";
  const step = backwards ? -1 : 1;
  const start = key === "Home" ? 0 : key === "End" ? options.length - 1 : currentIndex + step;
  for (let index = start; index >= 0 && index < options.length; index += step) {
    const option = options[index]!;
    if (!option.matches(':disabled,[aria-disabled="true"]')) return option;
  }
}
