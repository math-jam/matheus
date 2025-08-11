import pic from '../assets/matheus-01.webp'
import pattern from '../assets/pattern.svg'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage:`url(${pattern})`, backgroundSize:'120px'}}/>
      <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm text-brand-400 font-semibold tracking-wide uppercase">Portfólio Pessoal</p>
          <h1 className="mt-3 text-4xl sm:text-6xl font-semibold leading-tight">
            Olá! Eu sou <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">Matheus Jesuino de Andrade</span>.
          </h1>
          <p className="mt-6 text-neutral-300 max-w-xl">
            Desenvolvedor <strong>Full Stack</strong> com <strong>10 anos de experiência</strong>. Especialista em <strong>React.js</strong>, <strong>Java</strong> e <strong>React Native</strong>.
            Já passei por diversas empresas, liderei iniciativas e contribui ativamente em produtos de alto impacto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projetos" className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-400 text-neutral-900 font-medium shadow-glow">Ver Projetos</a>
            <a href="#contato" className="px-4 py-2 rounded-xl border border-neutral-700 hover:border-brand-400">Disponível para novos desafios</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-4 text-xs text-neutral-400">
            <li className="px-2 py-1 rounded-md border border-neutral-800">React</li>
            <li className="px-2 py-1 rounded-md border border-neutral-800">Java</li>
            <li className="px-2 py-1 rounded-md border border-neutral-800">React Native</li>
            <li className="px-2 py-1 rounded-md border border-neutral-800">Node.js</li>
            <li className="px-2 py-1 rounded-md border border-neutral-800">Tailwind CSS</li>
            <li className="px-2 py-1 rounded-md border border-neutral-800">AWS</li>
            <li className="px-2 py-1 rounded-md border border-neutral-800">PostgreSQL</li>
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-brand-400/30 to-purple-500/30 blur-xl" />
          <img src={pic} alt="Foto de Matheus" className="relative rounded-3xl w-full aspect-square object-cover border border-neutral-800" />
        </div>
      </div>
    </section>
  )
}
