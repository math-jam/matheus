import SectionTitle from './SectionTitle.jsx'
import { projects } from '../data/projects.js'
import mock from '../assets/reference-mock.webp'

export default function Projects() {
  return (
    <section id="projetos" className="py-16">
      <SectionTitle eyebrow="Portfólio" title="Alguns trabalhos e estudos" subtitle="Uma amostra do que venho construindo. Itens detalhados sob demanda." />
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <a key={p.title} href={p.href} className="group block rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/30 hover:border-brand-400/60 transition">
            <div className="relative">
              <img src={mock} alt="" className="w-full aspect-video object-cover opacity-90 group-hover:opacity-100 transition" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-neutral-300 text-sm mt-1">{p.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
