type ReadonlyFieldProps = {
  label: string;
  value: string;
  textarea?: boolean;
};

export function ReadonlyField({ label, value, textarea = false }: ReadonlyFieldProps) {
  const Component = textarea ? "textarea" : "input";

  return (
    <label className="block">
      <span className="text-[0.68rem] uppercase tracking-[0.28em] text-[var(--color-muted)]">{label}</span>
      <Component
        readOnly
        aria-label={label}
        value={value}
        className="mt-3 min-h-14 w-full rounded-[1.35rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-7 text-white/76 outline-none"
      />
    </label>
  );
}
