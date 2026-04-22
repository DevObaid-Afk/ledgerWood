export function SectionHeading({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.32em] text-text-accent">{eyebrow}</p> : null}
        <h2 className="mt-2 font-display text-3xl text-text-main md:text-4xl">{title}</h2>
        {description ? <p className="mt-3 text-sm leading-7 text-text-soft md:text-base">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}
