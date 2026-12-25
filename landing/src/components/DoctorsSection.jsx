import Button from './Button.jsx'
import FeatureCard from './FeatureCard.jsx'
import { consultationPreview, doctorFeatures } from '../data/content.js'
import { CONTACT_EMAIL } from '../data/config.js'

const requestAccess = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Solicitud de acceso para médicos y clínicas')}`

export default function DoctorsSection() {
  return (
    <section id="medicos" className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm text-mute">Para el personal de salud</p>
      <h2 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">Médicos y clínicas.</h2>
      <p className="mt-3 max-w-xl text-lg text-mute">Menos papeleo y más tiempo con el paciente: agenda, ficha y consulta en un solo lugar.</p>

      <ul className="mt-12 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {doctorFeatures.map(({ icon, title, description, status }) => (
          <FeatureCard key={title} icon={icon} title={title} description={description} status={status} action={status === 'Pronto' ? 'Avísame' : 'Ver más'} />
        ))}
      </ul>

      <div className="mt-20 grid items-center gap-10 rounded-[36px] bg-card px-8 py-12 text-white md:grid-cols-2 md:px-14 md:py-16">
        <div>
          <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">Una consulta, datos ordenados.</h3>
          <p className="mt-4 max-w-md text-white/65">Cada campo queda estructurado. Así, más adelante, podremos mostrar gráficas de evolución y hacer búsquedas inteligentes dentro del expediente de cada paciente.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={requestAccess}>Solicitar acceso</Button>
            <Button soft href="#modulos">Ver módulos</Button>
          </div>
        </div>
        <dl className="space-y-3" aria-label="Ejemplo de consulta con datos ficticios">
          {consultationPreview.map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white/10 px-5 py-3">
              <dt className="text-xs text-white/55">{label}</dt>
              <dd className="mt-0.5 text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
