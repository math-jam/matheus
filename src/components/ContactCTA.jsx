import SectionTitle from './SectionTitle.jsx'

export default function ContactCTA() {
  return (
    <section id="contato" className="py-16">
      <SectionTitle eyebrow="Contato" title="Tem um projeto em mente?" subtitle="Vamos conversar sobre como posso ajudar a tirar sua ideia do papel." />
      <div className="max-w-3xl mx-auto px-4">
        <div className="rounded-2xl border border-neutral-800 p-8 bg-gradient-to-br from-neutral-900/50 to-neutral-900/20">
          <form className="grid sm:grid-cols-2 gap-4">
            <input className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3" placeholder="Seu nome" />
            <input className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3" placeholder="Seu email" />
            <textarea className="sm:col-span-2 min-h-[120px] rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3" placeholder="Conte sobre sua ideia"></textarea>
            <button type="button" className="sm:col-span-2 px-4 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-neutral-900 font-medium shadow-glow">
              Enviar mensagem
            </button>
          </form>
          <p className="text-sm text-neutral-400 mt-4">Ou me chame diretamente: <a href="mailto:contato@matheus.dev" className="text-brand-400 hover:underline">contato@matheus.dev</a></p>
        </div>
      </div>
    </section>
  )
}
