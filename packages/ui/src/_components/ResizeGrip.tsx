export function ResizeGrip({
  horizontal,
  className,
}: {
  horizontal: boolean;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="1em"
      height="1em"
      viewBox="0 0 48 48"
      fill="currentColor"
    >
      <path
        stroke="currentColor"
        strokeWidth={4}
        d={
          horizontal
            ? "M40 17v2h-2v-2zM25 17v2h-2v-2zM10 17v2H8v-2zM40 29v2h-2v-2zM25 29v2h-2v-2zM10 29v2H8v-2z"
            : "M17 8h2v2h-2zM17 23h2v2h-2zM17 38h2v2h-2zM29 8h2v2h-2zM29 23h2v2h-2zM29 38h2v2h-2z"
        }
      />
    </svg>
  );
}
