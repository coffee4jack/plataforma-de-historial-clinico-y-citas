import { audiences } from '../data/content.js'

export default function AudienceSection() {
  return (
    <section id="seguridad" className="mx-auto max-w-6xl px-6 pb-28">
      <div className="grid gap-5 md:grid-cols-2">
        {audiences.map(({ title, description }) => (
          <article key={title} className="rounded-[28px] bg-card p-10 text-white">
            <h3 className="text-3xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-3 max-w-sm text-white/65">{description}</p>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-14 max-w-2xl text-center text-lg text-mute">SaludHN está en desarrollo. La demostración usa datos ficticios y almacenamiento local; el backend, el cifrado en servidores y el registro de accesos aún no están implementados.</p>
    </section>
  )
}
