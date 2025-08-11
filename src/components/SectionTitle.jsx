export default function SectionTitle({ eyebrow, title, subtitle, id }) {
  return (
    <header id={id} className="max-w-4xl mx-auto text-center mb-12">
      {eyebrow && <p className="text-brand-400 font-semibold tracking-wide uppercase">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl sm:text-4xl font-semibold">{title}</h2>
      {subtitle && <p className="mt-4 text-neutral-300">{subtitle}</p>}
    </header>
  )
}
