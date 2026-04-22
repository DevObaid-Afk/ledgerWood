export function Select({ label, options, error, ...props }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-text-soft">
      {label ? <span className="font-medium text-text-main">{label}</span> : null}
      <select
        className="w-full rounded-2xl border border-border-light bg-bg-card px-4 py-3 text-sm text-text-main outline-none transition focus:border-border-main focus:ring-2 focus:ring-accent-gold-soft/30"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  );
}
