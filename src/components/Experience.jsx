import SectionTitle from './SectionTitle.jsx'
import { experience } from '../data/experience.js'

export default function Experience() {
  return (
    <section id="experiencia" className="py-16">
      <SectionTitle eyebrow="Experiência" title="Explore minha trajetória" subtitle="Algumas passagens e responsabilidades ao longo dos anos." />
      <div className="max-w-6xl mx-auto px-4 space-y-4">
        {experience.map((item) => (
          <article key={item.company} className="rounded-2xl border border-neutral-800 p-6 bg-neutral-900/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-semibold">{item.role}</h3>
              <span className="text-sm text-neutral-400">{item.period}</span>
            </div>
            <p className="text-neutral-300 mt-1">{item.company}</p>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-neutral-300">
              {item.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-400 flex-none" /> {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
