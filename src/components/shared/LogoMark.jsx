export function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-bg-dark-wood text-lg font-semibold text-text-light shadow-[var(--shadow-soft)]">
        L
      </div>
      <div>
        <p className="font-display text-xl leading-none text-text-main">Ledgerwood</p>
        <p className="text-xs uppercase tracking-[0.3em] text-text-muted">Budget Intelligence</p>
      </div>
    </div>
  );
}
