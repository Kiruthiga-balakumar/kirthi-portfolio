export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/90">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl text-white sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p> : null}
    </div>
  );
}
