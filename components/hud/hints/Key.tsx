export default function Key({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <kbd
      className={`flex size-10 items-center justify-center rounded-sm border border-base bg-raised font-mono text-sm text-hi ${className}`}
    >
      {label}
    </kbd>
  );
}
