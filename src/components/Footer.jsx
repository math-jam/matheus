export default function Footer() {
  const links = [
    {label: 'GitHub', href: '#'},
    {label: 'LinkedIn', href: '#'},
    {label: 'Email', href: 'mailto:contato@matheus.dev'},
  ]
  return (
    <footer className="py-10 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-neutral-400 text-sm">© {new Date().getFullYear()} Matheus Jesuino de Andrade. Todos os direitos reservados.</p>
        <nav className="flex items-center gap-4 text-sm">
          {links.map(l => <a key={l.label} href={l.href} className="hover:text-brand-400">{l.label}</a>)}
        </nav>
      </div>
    </footer>
  )
}
