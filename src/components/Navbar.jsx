export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-800/60 backdrop-blur bg-neutral-950/75">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-purple-500 text-neutral-900 font-bold shadow-glow">M</span>
          <span className="font-semibold">Matheus.dev</span>
        </a>
        <div className="hidden sm:flex items-center gap-6 text-sm">
          <a href="#sobre" className="hover:text-brand-400">Sobre</a>
          <a href="#experiencia" className="hover:text-brand-400">Experiência</a>
          <a href="#projetos" className="hover:text-brand-400">Projetos</a>
          <a href="#contato" className="hover:text-brand-400">Contato</a>
        </div>
        <a href="#contato" className="px-3 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-neutral-900 font-medium shadow-glow">Fale comigo</a>
      </div>
    </nav>
  )
}
