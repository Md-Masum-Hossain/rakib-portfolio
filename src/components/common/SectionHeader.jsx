function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignment}`}>
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300/80">{eyebrow}</p> : null}
      <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-slate-300 sm:text-lg">{description}</p> : null}
    </div>
  );
}

export default SectionHeader;