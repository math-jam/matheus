export default function Metrics() {
  const items = [
    { label: 'Anos de experiência', value: '10+' },
    { label: 'Projetos entregues', value: '70+' },
    { label: 'Empresas atendidas', value: '20+' },
    { label: 'Stack principal', value: 'React • Java • RN' },
  ]
  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((m) => (
          <div key={m.label} className="rounded-2xl border border-neutral-800 p-6 text-center bg-neutral-900/30">
            <div className="text-3xl font-semibold text-brand-400">{m.value}</div>
            <div className="text-neutral-400 text-sm mt-1">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
