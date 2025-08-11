import SectionTitle from './SectionTitle.jsx'
import pic2 from '../assets/matheus-02.webp'

export default function About() {
  return (
    <section id="sobre" className="py-16">
      <SectionTitle eyebrow="Sobre mim" title="Um pouco da minha jornada" subtitle="10 anos aprendendo, construindo e entregando software de qualidade." />
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-4 text-neutral-300">
          <p>
            Atuo como desenvolvedor full stack com foco em experiência do usuário, performance e arquitetura limpa.
            Tenho forte domínio em <strong>React.js</strong>, <strong>Java</strong> e <strong>React Native</strong>, além de ampla vivência em integrações,
            microsserviços, automações e boas práticas de DevOps.
          </p>
          <p>
            Ao longo da minha carreira, colaborei com diferentes times e empresas, entregando landing pages de alta conversão, aplicativos completos,
            dashboards e sistemas corporativos. Meu portfólio é vasto e organizado – pronto para ser explorado.
          </p>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {[
              'Arquitetura limpa & testes',
              'APIs REST e WebSockets',
              'CI/CD, Docker e AWS',
              'UX, acessibilidade e performance',
              'Integrações com pagamentos',
              'Automação e IA aplicada'
            ].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400 inline-block" /> {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <img src={pic2} alt="Matheus sorrindo" className="rounded-2xl w-full object-cover border border-neutral-800" />
        </div>
      </div>
    </section>
  )
}
